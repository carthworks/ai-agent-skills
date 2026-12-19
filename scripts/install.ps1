# install.ps1 — Universal installer for ai-agent-skills (Skills, Plugins, Agents, Rules, MCP snippets)
# Usage:
#   Interactive:
#     irm https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.ps1 | iex
#   Direct install (backward-compatible):
#     .\scripts\install.ps1 -Target "plugins/fullstack-quality-pack" -WithDeps
#     .\scripts\install.ps1 -Target "skills/web/web-trust-and-compliance"
#     .\scripts\install.ps1 -Target "all"
#   Utility flags:
#     -List                   List all available plugins, skills, agents, rules, and MCPs
#     -DryRun                 Preview actions without modifying disk
#     -WithDeps               When installing a plugin, also install bundled skills/agents/rules and print MCP config
#     -Uninstall <target>     Remove an installed item from <TargetDir>
#     -TargetDir <dir>        Destination root directory (default: .agents)
#     -Branch <name>          Repository branch to fetch (default: main)

param(
    [string]$Target = "",
    [string]$Uninstall = "",
    [string]$TargetDir = ".agents",
    [string]$Branch = "main",
    [switch]$List,
    [switch]$DryRun,
    [switch]$WithDeps
)

$ErrorActionPreference = "Stop"

$Repo       = "carthworks/ai-agent-skills"
$ArchiveUrl = "https://github.com/$Repo/archive/refs/heads/$Branch.zip"
$TmpDir     = Join-Path $env:TEMP "ai-agent-skills-$(Get-Random)"

function Write-Header { Write-Host "`n$args" -ForegroundColor Cyan }
function Write-Ok     { Write-Host "  [OK] $args" -ForegroundColor Green }
function Write-Warn   { Write-Host "  [WARN] $args" -ForegroundColor Yellow }
function Write-Dim    { Write-Host "  $args" -ForegroundColor DarkGray }

function Resolve-LegacyAlias([string]$ItemRel) {
    $norm = $ItemRel -replace "\\", "/"
    $aliases = @{
        "plugins/quality-core"               = "plugins/fullstack-quality-pack"
        "plugins/fullstack-launch"           = "plugins/production-launch-pack"
        "plugins/secure-delivery"            = "plugins/web-security-pack"
        "agents/pr-reviewer"                 = "agents/code-reviewer"
        "agents/pr-reviewer.agent.json"      = "agents/code-reviewer"
        "agents/qa-tester"                   = "agents/qa-engineer"
        "agents/qa-tester.agent.json"        = "agents/qa-engineer"
        "agents/security-auditor.agent.json" = "agents/security-auditor"
        "agents/code-reviewer.agent.json"    = "agents/code-reviewer"
        "agents/qa-engineer.agent.json"      = "agents/qa-engineer"
        "rules/git-safety"                   = "rules/token-efficiency.md"
        "rules/git-safety.md"                = "rules/token-efficiency.md"
        "rules/typescript-strict"            = "rules/typescript-strict-guardrails.md"
        "rules/typescript-strict.md"         = "rules/typescript-strict-guardrails.md"
        "rules/web-compliance"               = "rules/clean-architecture-boundaries.md"
        "rules/web-compliance.md"            = "rules/clean-architecture-boundaries.md"
        "rules/secret-hygiene"               = "rules/security-and-secret-hygiene.md"
        "rules/secret-hygiene.md"            = "rules/security-and-secret-hygiene.md"
    }
    if ($aliases.ContainsKey($norm)) { return $aliases[$norm] }
    return $norm
}

# --- Uninstall mode (offline) ---
if ($Uninstall -ne "") {
    $norm = Resolve-LegacyAlias $Uninstall
    $baseName = Split-Path ($norm -replace "/", "\") -Leaf
    $removed = $false
    foreach ($sub in @("plugins", "agents", "rules", "skills")) {
        $cand = Join-Path (Join-Path $TargetDir $sub) $baseName
        if (Test-Path $cand) {
            if ($DryRun) {
                Write-Warn "[DRY-RUN] Would remove $cand"
            } else {
                Remove-Item -Recurse -Force $cand
                Write-Ok "Removed $cand"
            }
            $removed = $true
        }
    }
    if (-not $removed) { Write-Warn "Not found in $TargetDir`: $Uninstall" }
    return
}

function Get-DynamicCatalogue([string]$RootPath) {
    $items = @()
    $pluginsDir = Join-Path $RootPath "plugins"
    if (Test-Path $pluginsDir) {
        Get-ChildItem $pluginsDir -Directory | Sort-Object Name | ForEach-Object {
            $items += "plugins/$($_.Name)"
        }
    }
    $skillsDir = Join-Path $RootPath "skills"
    if (Test-Path $skillsDir) {
        Get-ChildItem $skillsDir -Directory -Recurse -Depth 1 | Sort-Object FullName | ForEach-Object {
            if (Test-Path (Join-Path $_.FullName "SKILL.md")) {
                $rel = $_.FullName.Substring($RootPath.Length + 1) -replace "\\", "/"
                $items += $rel
            }
        }
    }
    $agentsDir = Join-Path $RootPath "agents"
    if (Test-Path $agentsDir) {
        Get-ChildItem $agentsDir -Directory | Sort-Object Name | ForEach-Object {
            $items += "agents/$($_.Name)"
        }
    }
    $rulesDir = Join-Path $RootPath "rules"
    if (Test-Path $rulesDir) {
        Get-ChildItem $rulesDir -File -Filter "*.md" | Sort-Object Name | ForEach-Object {
            $items += "rules/$($_.Name)"
        }
    }
    return $items
}

function Install-Item-Path([string]$ItemRel, [string]$ExtractedRoot, [bool]$IncludeDeps) {
    $normRel = Resolve-LegacyAlias $ItemRel
    $targetPath = Join-Path $ExtractedRoot ($normRel -replace "/", "\")

    if (-not (Test-Path $targetPath)) {
        if (Test-Path (Join-Path $ExtractedRoot "plugins\$normRel")) {
            $targetPath = Join-Path $ExtractedRoot "plugins\$normRel"
            $normRel = "plugins/$normRel"
        } elseif (Test-Path (Join-Path $ExtractedRoot "rules\$normRel")) {
            $targetPath = Join-Path $ExtractedRoot "rules\$normRel"
            $normRel = "rules/$normRel"
        } elseif (Test-Path (Join-Path $ExtractedRoot "rules\$normRel.md")) {
            $targetPath = Join-Path $ExtractedRoot "rules\$normRel.md"
            $normRel = "rules/$normRel.md"
        } elseif (Test-Path (Join-Path $ExtractedRoot "agents\$normRel")) {
            $targetPath = Join-Path $ExtractedRoot "agents\$normRel"
            $normRel = "agents/$normRel"
        } else {
            $match = Get-ChildItem -Path (Join-Path $ExtractedRoot "skills") -Directory -Recurse | Where-Object { $_.Name -eq $normRel } | Select-Object -First 1
            if ($match) {
                $targetPath = $match.FullName
                $normRel = $match.FullName.Substring($ExtractedRoot.Length + 1) -replace "\\", "/"
            }
        }
    }

    if (-not (Test-Path $targetPath)) {
        Write-Warn "Not found: $ItemRel"
        return
    }

    $baseName = Split-Path $targetPath -Leaf
    $destSub = Join-Path $TargetDir "skills"
    $typeLabel = "Skill"

    if ($normRel -like "plugins/*") {
        $destSub = Join-Path $TargetDir "plugins"
        $typeLabel = "Plugin"
    } elseif ($normRel -like "agents/*") {
        $destSub = Join-Path $TargetDir "agents"
        $typeLabel = "Agent"
    } elseif ($normRel -like "rules/*") {
        $destSub = Join-Path $TargetDir "rules"
        $typeLabel = "Rule"
    }

    $finalDest = Join-Path $destSub $baseName
    if ($DryRun) {
        Write-Warn "[DRY-RUN] Would install [$typeLabel]: $baseName -> $finalDest"
    } else {
        New-Item -ItemType Directory -Force -Path $destSub | Out-Null
        if (Test-Path $finalDest) { Remove-Item -Recurse -Force $finalDest }
        Copy-Item -Recurse -Force $targetPath $finalDest
        Write-Ok "Installed [$typeLabel]: $baseName -> $finalDest"
    }

    if ($typeLabel -eq "Plugin" -and $IncludeDeps) {
        $pluginJsonPath = Join-Path $targetPath "plugin.json"
        if (Test-Path $pluginJsonPath) {
            $plugin = Get-Content $pluginJsonPath -Raw | ConvertFrom-Json
            foreach ($s in @($plugin.components.skills)) { if ($s) { Install-Item-Path $s $ExtractedRoot $false } }
            foreach ($a in @($plugin.components.agents)) { if ($a) { Install-Item-Path $a $ExtractedRoot $false } }
            foreach ($r in @($plugin.components.rules))  { if ($r) { Install-Item-Path $r $ExtractedRoot $false } }
            foreach ($m in @($plugin.components.mcps)) {
                if ($m) {
                    $mcpFile = Join-Path $ExtractedRoot (($m -replace "/", "\") + "\mcp.json")
                    if (Test-Path $mcpFile) {
                        Write-Warn "MCP config needed for $m (add to $TargetDir\mcp_config.json):"
                        Get-Content $mcpFile -Raw | Write-Host
                    }
                }
            }
        }
    }
}

try {
    Write-Header "Fetching developer-agent-stack ($Branch)..."

    $ZipPath = Join-Path $env:TEMP "ai-agent-skills-$(Get-Random).zip"
    Invoke-WebRequest -Uri $ArchiveUrl -OutFile $ZipPath -UseBasicParsing
    Expand-Archive -Path $ZipPath -DestinationPath $TmpDir -Force
    Remove-Item $ZipPath -Force

    $ExtractedRoot = Get-ChildItem $TmpDir -Directory | Select-Object -First 1 -ExpandProperty FullName
    $Catalogue = Get-DynamicCatalogue $ExtractedRoot

    if ($List) {
        Write-Header "Available Components ($($Catalogue.Count)):"
        foreach ($entry in $Catalogue) { Write-Host "  - $entry" }
        $mcpsDir = Join-Path $ExtractedRoot "mcps"
        if (Test-Path $mcpsDir) {
            Write-Header "Available MCP Definitions (configure in $TargetDir\mcp_config.json):"
            Get-ChildItem $mcpsDir -Recurse -Filter "mcp.json" | Sort-Object FullName | ForEach-Object {
                $rel = $_.DirectoryName.Substring($ExtractedRoot.Length + 1) -replace "\\", "/"
                Write-Host "  - $rel"
            }
        }
        return
    }

    if ($Target -ne "") {
        if ($Target -eq "all") {
            Write-Header "Installing full Developer Agent Stack into $TargetDir\..."
            foreach ($entry in $Catalogue) { Install-Item-Path $entry $ExtractedRoot $false }
            Write-Ok "Full stack processed for $TargetDir\ (Skills, Plugins, Agents, Rules)"
            return
        }
        Install-Item-Path $Target $ExtractedRoot ([bool]$WithDeps)
        return
    }

    # Dynamic interactive menu
    Write-Header "Available Plugins, Skills, Agents & Rules ($($Catalogue.Count) total):"
    for ($i = 0; $i -lt $Catalogue.Count; $i++) {
        Write-Host ("  {0,2}) {1}" -f ($i + 1), $Catalogue[$i])
    }
    Write-Host ""
    Write-Host "   a) Install everything"
    Write-Host "   q) Quit"
    Write-Host ""
    $Selection = Read-Host "Select items (comma-separated numbers, or a/q)"

    if ($Selection -eq "q" -or [string]::IsNullOrWhiteSpace($Selection)) {
        Write-Dim "Aborted."
        return
    }

    if ($Selection -eq "a") {
        foreach ($entry in $Catalogue) { Install-Item-Path $entry $ExtractedRoot $false }
    } else {
        $Keys = $Selection -split "," | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne "" }
        foreach ($key in $Keys) {
            $parsed = 0
            if (-not [int]::TryParse($key, [ref]$parsed) -or $parsed -lt 1 -or $parsed -gt $Catalogue.Count) {
                Write-Warn "Unknown selection: $key - skipping"
                continue
            }
            Install-Item-Path $Catalogue[$parsed - 1] $ExtractedRoot ([bool]$WithDeps)
        }
    }

    Write-Header "Done! Selected items processed for $TargetDir\"
    Write-Dim "Commit $TargetDir\ to share with your team (never commit secrets or real .env values)."
} finally {
    if (Test-Path $TmpDir) { Remove-Item -Recurse -Force $TmpDir }
}
