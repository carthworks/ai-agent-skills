#!/usr/bin/env bash
# install.sh — Universal installer for ai-agent-skills (Skills, Plugins, Agents, Rules, MCP snippets)
# Usage:
#   Interactive:
#     bash -c "$(curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh)"
#   Direct install (backward-compatible):
#     install.sh skills/web/production-web-app-launch
#     install.sh plugins/fullstack-quality-pack --with-deps
#     install.sh all
#   Flags:
#     --list                  List all available plugins, skills, agents, rules, and MCPs
#     --dry-run               Preview actions without modifying disk
#     --with-deps             When installing a plugin, also install bundled skills/agents/rules and print MCP config
#     --uninstall <target>    Remove an installed item from <target-dir>
#     --target-dir <dir>      Destination root directory (default: .agents)
#     --branch <name>         Repository branch to fetch (default: main)
#     --help                  Show help

set -euo pipefail

REPO="carthworks/ai-agent-skills"
BRANCH="main"
TARGET_DIR=".agents"
DRY_RUN=0
WITH_DEPS=0
MODE="install"
TARGETS=()

red()    { echo -e "\033[0;31m$*\033[0m"; }
green()  { echo -e "\033[0;32m$*\033[0m"; }
yellow() { echo -e "\033[0;33m$*\033[0m"; }
bold()   { echo -e "\033[1m$*\033[0m"; }
dim()    { echo -e "\033[2m$*\033[0m"; }

show_help() {
  sed -n '2,18p' "$0" | sed 's/^# \{0,1\}//'
  exit 0
}

# --- parse arguments ---
while [[ $# -gt 0 ]]; do
  case "$1" in
    --list)        MODE="list"; shift ;;
    --dry-run)     DRY_RUN=1; shift ;;
    --with-deps)   WITH_DEPS=1; shift ;;
    --uninstall)   MODE="uninstall"; shift; [[ $# -gt 0 ]] && { TARGETS+=("$1"); shift; } ;;
    --target-dir)  shift; [[ $# -gt 0 ]] || { red "Error: --target-dir requires a value"; exit 1; }; TARGET_DIR="$1"; shift ;;
    --branch)      shift; [[ $# -gt 0 ]] || { red "Error: --branch requires a value"; exit 1; }; BRANCH="$1"; shift ;;
    --help|-h)     show_help ;;
    --)            shift; while [[ $# -gt 0 ]]; do TARGETS+=("$1"); shift; done ;;
    *)             TARGETS+=("$1"); shift ;;
  esac
done

normalize_alias() {
  case "$1" in
    "plugins/quality-core"|"quality-core")                             echo "plugins/fullstack-quality-pack" ;;
    "plugins/fullstack-launch"|"fullstack-launch")                     echo "plugins/production-launch-pack" ;;
    "plugins/secure-delivery"|"secure-delivery")                       echo "plugins/web-security-pack" ;;
    "agents/pr-reviewer"|"agents/pr-reviewer.agent.json"|"pr-reviewer"|"pr-reviewer.agent.json") echo "agents/code-reviewer" ;;
    "agents/qa-tester"|"agents/qa-tester.agent.json"|"qa-tester"|"qa-tester.agent.json")         echo "agents/qa-engineer" ;;
    "agents/security-auditor.agent.json")                              echo "agents/security-auditor" ;;
    "agents/code-reviewer.agent.json")                                 echo "agents/code-reviewer" ;;
    "agents/qa-engineer.agent.json")                                   echo "agents/qa-engineer" ;;
    "rules/git-safety"|"rules/git-safety.md"|"git-safety"|"git-safety.md")                       echo "rules/token-efficiency.md" ;;
    "rules/typescript-strict"|"rules/typescript-strict.md"|"typescript-strict"|"typescript-strict.md") echo "rules/typescript-strict-guardrails.md" ;;
    "rules/web-compliance"|"rules/web-compliance.md"|"web-compliance"|"web-compliance.md")       echo "rules/clean-architecture-boundaries.md" ;;
    "rules/secret-hygiene"|"rules/secret-hygiene.md"|"secret-hygiene"|"secret-hygiene.md")       echo "rules/security-and-secret-hygiene.md" ;;
    *) echo "$1" ;;
  esac
}

# --- uninstall mode (no network needed) ---
if [[ "$MODE" == "uninstall" ]]; then
  if [[ ${#TARGETS[@]} -eq 0 ]]; then
    red "Error: --uninstall requires at least one target path or name."
    exit 1
  fi
  for raw in "${TARGETS[@]}"; do
    target=$(normalize_alias "$raw")
    base=$(basename "$target")
    removed=0
    for sub in plugins agents rules skills; do
      cand="$TARGET_DIR/$sub/$base"
      if [[ -e "$cand" ]]; then
        if [[ $DRY_RUN -eq 1 ]]; then
          yellow "  [DRY-RUN] Would remove $cand"
        else
          rm -rf "$cand"
          green "  ✅ Removed $cand"
        fi
        removed=1
      fi
    done
    if [[ $removed -eq 0 ]]; then
      yellow "  ⚠️  Not found in $TARGET_DIR: $raw"
    fi
  done
  exit 0
fi

# --- prerequisite checks ---
for cmd in curl tar; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    red "Error: required command '$cmd' is not installed or not in PATH."
    exit 1
  fi
done

BASE_URL="https://github.com/${REPO}/archive/refs/heads/${BRANCH}.tar.gz"
TMP_DIR=$(mktemp -d)
cleanup() { rm -rf "$TMP_DIR"; }
trap cleanup EXIT

bold "📦 Fetching developer-agent-stack (${BRANCH})..."
if ! curl -fsSL "$BASE_URL" | tar -xz -C "$TMP_DIR" --strip-components=1; then
  red "Error: failed to download or extract archive from $BASE_URL"
  exit 1
fi

# --- dynamic catalogue listing ---
build_catalogue() {
  ITEMS=()
  while IFS= read -r d; do ITEMS+=("${d#$TMP_DIR/}"); done < <(find "$TMP_DIR/plugins" -mindepth 1 -maxdepth 1 -type d 2>/dev/null | sort)
  while IFS= read -r d; do
    [[ -f "$d/SKILL.md" ]] && ITEMS+=("${d#$TMP_DIR/}")
  done < <(find "$TMP_DIR/skills" -mindepth 2 -maxdepth 2 -type d 2>/dev/null | sort)
  while IFS= read -r d; do ITEMS+=("${d#$TMP_DIR/}"); done < <(find "$TMP_DIR/agents" -mindepth 1 -maxdepth 1 -type d 2>/dev/null | sort)
  while IFS= read -r f; do ITEMS+=("${f#$TMP_DIR/}"); done < <(find "$TMP_DIR/rules" -mindepth 1 -maxdepth 1 -type f -name '*.md' 2>/dev/null | sort)
}

if [[ "$MODE" == "list" ]]; then
  build_catalogue
  bold "\nAvailable Components:"
  for item in "${ITEMS[@]}"; do echo "  - $item"; done
  if [[ -d "$TMP_DIR/mcps" ]]; then
    bold "\nAvailable MCP Definitions (configure in ${TARGET_DIR}/mcp_config.json):"
    find "$TMP_DIR/mcps" -name 'mcp.json' 2>/dev/null | sort | while IFS= read -r m; do
      echo "  - $(dirname "${m#$TMP_DIR/}")"
    done
  fi
  exit 0
fi

print_mcp_snippet() {
  local mcp_path="$1"
  local json_file="$TMP_DIR/$mcp_path/mcp.json"
  [[ -f "$json_file" ]] || return 0
  yellow "  ℹ️  MCP config needed for $mcp_path (add to $TARGET_DIR/mcp_config.json):"
  cat "$json_file"
  echo ""
}

install_plugin_deps() {
  local plugin_json="$1/plugin.json"
  [[ -f "$plugin_json" ]] || return 0
  if ! command -v node >/dev/null 2>&1; then
    yellow "  ⚠️  node not found; cannot auto-resolve plugin.json dependencies. Install components manually."
    return 0
  fi
  local deps
  deps=$(node -e "
    const d = JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8'));
    const c = d.components || {};
    for (const s of c.skills || []) console.log('COPY:' + s);
    for (const a of c.agents || []) console.log('COPY:' + a);
    for (const r of c.rules || [])  console.log('COPY:' + r);
    for (const m of c.mcps || [])   console.log('MCP:' + m);
  " "$plugin_json")
  while IFS= read -r line; do
    [[ -z "$line" ]] && continue
    if [[ "$line" == COPY:* ]]; then
      install_item "${line#COPY:}" 0
    elif [[ "$line" == MCP:* ]]; then
      print_mcp_snippet "${line#MCP:}"
    fi
  done <<< "$deps"
}

install_item() {
  local raw="$1"
  local allow_deps="${2:-$WITH_DEPS}"
  local target
  target=$(normalize_alias "$raw")
  local found_path=""

  if [[ -e "$TMP_DIR/$target" ]]; then
    found_path="$TMP_DIR/$target"
  elif [[ -d "$TMP_DIR/plugins/$target" ]]; then
    found_path="$TMP_DIR/plugins/$target"
  elif [[ -f "$TMP_DIR/rules/$target" ]]; then
    found_path="$TMP_DIR/rules/$target"
  elif [[ -f "$TMP_DIR/rules/${target}.md" ]]; then
    found_path="$TMP_DIR/rules/${target}.md"
  elif [[ -d "$TMP_DIR/agents/$target" ]]; then
    found_path="$TMP_DIR/agents/$target"
  elif [[ -d "$TMP_DIR/agents/${target%.agent.json}" ]]; then
    found_path="$TMP_DIR/agents/${target%.agent.json}"
  else
    local skill_match
    skill_match=$(find "$TMP_DIR/skills" -maxdepth 2 -type d -name "$target" 2>/dev/null | head -n 1 || true)
    [[ -n "$skill_match" ]] && found_path="$skill_match"
  fi

  if [[ -z "$found_path" ]]; then
    red "  ❌ Not found: '$raw'"
    return 1
  fi

  local rel_path="${found_path#$TMP_DIR/}"
  local base_name
  base_name=$(basename "$found_path")
  local dest_dir item_type

  case "$rel_path" in
    plugins/*) dest_dir="$TARGET_DIR/plugins"; item_type="Plugin" ;;
    agents/*)  dest_dir="$TARGET_DIR/agents";  item_type="Agent" ;;
    rules/*)   dest_dir="$TARGET_DIR/rules";   item_type="Rule" ;;
    skills/*)  dest_dir="$TARGET_DIR/skills";  item_type="Skill" ;;
    *)         dest_dir="$TARGET_DIR/custom";  item_type="Custom" ;;
  esac

  if [[ $DRY_RUN -eq 1 ]]; then
    yellow "  [DRY-RUN] Would install [$item_type]: $base_name → $dest_dir/$base_name"
  else
    mkdir -p "$dest_dir"
    rm -rf "$dest_dir/$base_name"
    cp -r "$found_path" "$dest_dir/$base_name"
    green "  ✅ Installed [$item_type]: $base_name → $dest_dir/$base_name"
  fi

  if [[ "$item_type" == "Plugin" && "$allow_deps" -eq 1 ]]; then
    install_plugin_deps "$found_path"
  fi
}

# --- Direct argument installation ---
if [[ ${#TARGETS[@]} -gt 0 ]]; then
  if [[ "${TARGETS[0]}" == "all" ]]; then
    bold "🚀 Installing full Developer Agent Stack into ${TARGET_DIR}/..."
    build_catalogue
    for item in "${ITEMS[@]}"; do
      install_item "$item" 0
    done
    green "✅ Full stack processed for ${TARGET_DIR}/ (Skills, Plugins, Agents, Rules)"
    exit 0
  fi
  for item in "${TARGETS[@]}"; do
    install_item "$item" "$WITH_DEPS"
  done
  exit 0
fi

# --- Dynamic interactive menu ---
build_catalogue
echo ""
bold "Available Plugins, Skills, Agents & Rules (${#ITEMS[@]} total):"
echo ""
idx=1
for item in "${ITEMS[@]}"; do
  printf "  %2d) %s\n" "$idx" "$item"
  idx=$((idx + 1))
done
echo ""
echo "   a) Install everything"
echo "   q) Quit"
echo ""

SELECTION=""
if [ -t 0 ]; then
  read -rp "$(bold 'Select items (comma-separated numbers, or a/q): ')" SELECTION || true
elif [ -r /dev/tty ]; then
  read -rp "$(bold 'Select items (comma-separated numbers, or a/q): ')" SELECTION </dev/tty 2>/dev/null || true
elif [ -r /dev/conin ]; then
  read -rp "$(bold 'Select items (comma-separated numbers, or a/q): ')" SELECTION </dev/conin 2>/dev/null || true
fi

if [[ -z "${SELECTION:-}" || "$SELECTION" == "q" ]]; then
  dim "No selection made or aborted. Exiting."
  exit 0
fi

if [[ "$SELECTION" == "a" ]]; then
  for item in "${ITEMS[@]}"; do
    install_item "$item" 0
  done
else
  IFS=',' read -ra KEYS <<< "$SELECTION"
  for key in "${KEYS[@]}"; do
    key=$(echo "$key" | tr -d ' ')
    if [[ ! "$key" =~ ^[0-9]+$ ]] || (( key < 1 || key > ${#ITEMS[@]} )); then
      red "  ⚠️  Unknown selection: $key — skipping"
      continue
    fi
    install_item "${ITEMS[$((key - 1))]}" "$WITH_DEPS"
  done
fi

echo ""
bold "Done! Selected items processed for ${TARGET_DIR}/"
dim "Commit ${TARGET_DIR}/ to share with your team (never commit secrets or real .env values)."
