---
name: python-modern-tooling
description: |
  Guides modern Python project setup and quality standards using uv, pyproject.toml,
  ruff (linting & formatting), strict mypy/pyright typing, Pydantic v2 boundary
  validation, safe async I/O patterns, and pytest layout. Use when creating,
  refactoring, or reviewing Python services, CLIs, or libraries. Do NOT use for
  TypeScript/Node.js projects (use typescript-strict-mode) or exploratory Jupyter
  notebooks.
license: Apache-2.0
metadata:
  version: v1
  publisher: carthworks
  tags:
    - python
    - uv
    - ruff
    - pydantic
    - typing
    - tooling
---

# Modern Python Tooling & Standards

## Canonical Stack

| Concern | Recommended Tool | Avoid |
|---|---|---|
| Packaging / venv / lockfile | `uv` + `pyproject.toml` + `uv.lock` | Unpinned `pip install` into global Python |
| Lint & Format | `ruff check` + `ruff format` | Separate unconfigured `flake8` + `isort` + `black` stacks |
| Type Checking | `pyright` (strict) or `mypy --strict` | Untyped public functions / bare `Any` |
| Data Validation | `pydantic` v2 (`BaseModel`, `model_validate`) | Manual unchecked `dict.get()` chains at boundaries |
| Testing | `pytest` + `pytest-asyncio` | Ad-hoc print scripts |

## Minimal `pyproject.toml` Baseline

```toml
[project]
name = "my-service"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = []

[dependency-groups]
dev = ["pytest>=8", "ruff>=0.6", "mypy>=1.11"]

[tool.ruff]
line-length = 100
target-version = "py311"

[tool.ruff.lint]
select = ["E", "F", "I", "UP", "B", "SIM", "S", "ASYNC"]

[tool.mypy]
python_version = "3.11"
strict = true
warn_unused_ignores = true
```

## Safe Coding & Async Pitfalls

- **Never use mutable default arguments**: Use `items: list[str] | None = None` or `field(default_factory=list)` in dataclasses/Pydantic.
- **Never block the event loop**: Inside `async def`, use async clients (`httpx.AsyncClient`, `asyncpg`) — never `time.sleep()` or sync `requests.get()`. Offload unavoidable sync CPU/IO with `asyncio.to_thread(...)`.
- **Keep references to background tasks**: Store `asyncio.create_task()` handles so tasks are not garbage-collected mid-flight and exceptions are awaited/logged.
- **Validate external payloads with Pydantic v2**: Parse untrusted JSON and environment settings (`pydantic-settings`) at boundaries using `model_validate_json()`.
- **Explicit exceptions**: Catch specific exception types — never bare `except:`. Re-raise with `from err` to preserve tracebacks.
- **Subprocess safety**: Pass argument lists with `shell=False` and explicit `timeout=` / `check=True`.

## Standard Verification Loop

```bash
uv sync --frozen          # Reproducible install from uv.lock
uv run ruff check .       # Lint (including security S & async rules)
uv run ruff format --check .
uv run mypy src tests     # Strict static typing
uv run pytest -q          # Automated test suite
```

## Checklist

- [ ] `pyproject.toml` pins `requires-python` and `uv.lock` is committed.
- [ ] `ruff` configured with security (`S`), bugbear (`B`), and `ASYNC` rules.
- [ ] Public functions and boundaries have full type annotations passing strict `mypy`/`pyright`.
- [ ] External inputs and settings validated with Pydantic v2.
- [ ] No blocking sync I/O inside `async def` handlers and no bare `except:` blocks.
- [ ] Reproducible CI commands run with `uv run` and `--frozen`.
