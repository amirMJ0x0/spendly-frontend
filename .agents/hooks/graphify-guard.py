#!/usr/bin/env python3
"""Antigravity hook: enforce the graphify rule (CLAUDE.md / AGENTS.md).

Mirrors the Claude Code guards in .claude/settings.json:
  - PreToolUse  : block the first raw read_file and the first raw search
                  command per conversation until `graphify query` has run.
  - PostToolUse : record that `graphify query|explain|path` did run.

Reads the event JSON on stdin, writes the decision JSON on stdout.
Every failure appends a line to graphify-guard.log (next to this file, so it
stays in the project and can be committed or deleted with it). Nothing is
silenced.
"""

import json
import os
import pathlib
import re
import sys

LOG_PATH = pathlib.Path(__file__).resolve().parent / "graphify-guard.log"
MAX_LOG_BYTES = 200_000

# Commands that read the codebase directly instead of asking the graph.
SEARCH_RE = re.compile(
    r"(?:^|[\s;&|(`])(?:rg|grep|egrep|fgrep|ag|ack|fd|find|cat|head|tail|"
    r"less|more|bat|nl|git\s+grep)\b"
)
# Commands that make the session "oriented".
QUERY_RE = re.compile(r"\bgraphify\s+(?:query|explain|path)\b")

DENY_READ = (
    "Run `graphify query \"<your question>\"` first, then read only the "
    "lines it points to. Retry this read after that."
)
DENY_SEARCH = (
    "Run `graphify query \"<your question>\"` first. Use `graphify path` for "
    "relationships and `graphify explain` for one concept. Retry after that."
)


def log(event, message):
    """Append one line to the guard log. Never raises."""
    try:
        cid = os.environ.get("ANTIGRAVITY_CONVERSATION_ID", "-")
        line = f"{cid}\t{event}\t{message}\n"
        if LOG_PATH.exists() and LOG_PATH.stat().st_size > MAX_LOG_BYTES:
            LOG_PATH.with_suffix(".log.tmp").write_text(
                LOG_PATH.read_text(errors="replace")[-MAX_LOG_BYTES:]
            )
            LOG_PATH.with_suffix(".log.tmp").replace(LOG_PATH)
        with LOG_PATH.open("a", encoding="utf-8") as f:
            f.write(line)
    except OSError:
        pass


def graphify_root(payload):
    """Return the folder that holds graphify-out/graph.json, or None."""
    candidates = []
    if payload.get("cwd"):
        candidates.append(payload["cwd"])
    candidates.extend(payload.get("workspacePaths") or [])
    for cand in candidates:
        if (pathlib.Path(cand) / "graphify-out" / "graph.json").is_file():
            return cand
    return None


def state_dir(payload):
    base = os.environ.get("TMPDIR") or "/tmp"
    cid = re.sub(r"[^A-Za-z0-9._-]", "_", payload.get("conversationId") or "no-session")
    path = pathlib.Path(base) / "antigravity-graphify-guard" / cid
    path.mkdir(parents=True, exist_ok=True)
    return path


def emit(data):
    sys.stdout.write(json.dumps(data) + "\n")
    sys.stdout.flush()


def allow():
    emit({"decision": "allow"})


def deny(reason):
    emit({"decision": "deny", "reason": reason})


def first_time(state, flag):
    """True on the first call for this flag, False after that."""
    marker = state / flag
    if marker.exists():
        return False
    marker.touch()
    return True


def main():
    event = "PreToolUse"
    try:
        raw = sys.stdin.read()
        try:
            payload = json.loads(raw) if raw.strip() else {}
        except json.JSONDecodeError as exc:
            log(event, f"bad JSON on stdin: {exc}")
            emit({"decision": "allow"})
            return

        event = payload.get("hookEventName") or "PreToolUse"

        if graphify_root(payload) is None:
            # No graph in this workspace: no guard, no noise.
            emit({} if event == "PostToolUse" else {"decision": "allow"})
            return

        state = state_dir(payload)
    except Exception as exc:  # noqa: BLE001 - a hook must not crash the agent
        log(event, f"guard failed: {type(exc).__name__}: {exc}")
        emit({} if event == "PostToolUse" else {"decision": "allow"})
        return

    tool = payload.get("toolCall") or {}
    name = tool.get("name") or ""
    args = tool.get("args") or {}
    command = args.get("CommandLine") or ""

    if event == "PostToolUse":
        if name == "run_command" and QUERY_RE.search(command):
            (state / "oriented").touch()
        emit({})
        return

    # PreToolUse
    if (state / "oriented").exists():
        allow()
        return

    if name == "read_file":
        deny(DENY_READ) if first_time(state, "read-warned") else allow()
        return

    if name == "run_command":
        if QUERY_RE.search(command):
            allow()
            return
        if SEARCH_RE.search(command):
            deny(DENY_SEARCH) if first_time(state, "search-warned") else allow()
            return

    allow()


if __name__ == "__main__":
    main()
