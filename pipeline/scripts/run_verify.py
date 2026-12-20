#!/usr/bin/env python3
"""Run the SymPy verification scripts with a cache, a worker pool and timeouts.

Each script in pipeline/verify/ is a standalone check for one problem. A pass
is cached under .cache/verify/ keyed by the script content and the problem file
it verifies, so unchanged problems are skipped. Changed or new scripts run in
up to --jobs parallel subprocesses, each bounded by --timeout seconds.

Usage:
  pipeline/.venv/bin/python pipeline/scripts/run_verify.py [paths...] [options]

Options:
  --jobs N      parallel workers (default: 3, the CPU quota)
  --timeout S   per-script timeout in seconds (default: 120)
  --force       ignore the cache and re-run everything
  --no-cache    run without reading or writing the cache
"""
import argparse
import concurrent.futures
import glob
import hashlib
import os
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VERIFY = os.path.join(ROOT, "pipeline", "verify")
PROBLEMS = os.path.join(ROOT, "src", "content", "problems")
CACHE = os.path.join(ROOT, ".cache", "verify")
VERSION = "1"


def cache_key(script):
    digest = hashlib.sha256(VERSION.encode())
    with open(script, "rb") as handle:
        digest.update(handle.read())
    problem = os.path.join(PROBLEMS, os.path.basename(script)[:-3] + ".md")
    if os.path.exists(problem):
        with open(problem, "rb") as handle:
            digest.update(handle.read())
    return digest.hexdigest()


def cached(script):
    return os.path.exists(os.path.join(CACHE, cache_key(script) + ".ok"))


def mark(script):
    os.makedirs(CACHE, exist_ok=True)
    with open(os.path.join(CACHE, cache_key(script) + ".ok"), "w") as handle:
        handle.write(os.path.basename(script) + "\n")


def run(script, timeout):
    started = time.time()
    try:
        result = subprocess.run(
            [sys.executable, script],
            capture_output=True,
            text=True,
            timeout=timeout,
            cwd=ROOT,
        )
    except subprocess.TimeoutExpired:
        return script, "timeout", time.time() - started, f"exceeded {timeout}s"
    elapsed = time.time() - started
    if result.returncode != 0:
        tail = "\n".join((result.stderr or result.stdout or "").strip().splitlines()[-4:])
        return script, "failed", elapsed, tail
    return script, "passed", elapsed, ""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("paths", nargs="*")
    parser.add_argument("--jobs", type=int, default=min(3, os.cpu_count() or 1))
    parser.add_argument("--timeout", type=int, default=120)
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--no-cache", action="store_true")
    args = parser.parse_args()

    patterns = args.paths or [os.path.join(VERIFY, "*.py")]
    scripts = sorted({s for pattern in patterns for s in glob.glob(pattern)})
    if not scripts:
        print("no verification scripts found", file=sys.stderr)
        return 1

    use_cache = not args.no_cache
    todo = scripts if args.force or not use_cache else [s for s in scripts if not cached(s)]
    skipped = len(scripts) - len(todo)
    started = time.time()
    counts = {"passed": 0, "failed": 0, "timeout": 0}
    failures = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.jobs) as pool:
        futures = [pool.submit(run, s, args.timeout) for s in todo]
        for future in concurrent.futures.as_completed(futures):
            script, status, elapsed, detail = future.result()
            counts[status] += 1
            if status == "passed" and use_cache:
                mark(script)
            elif status != "passed":
                failures.append((script, status, detail))

    for script, status, detail in sorted(failures):
        print(f"{status.upper()}: {os.path.relpath(script, ROOT)}")
        if detail:
            print("  " + detail.replace("\n", "\n  "))

    wall = time.time() - started
    print(
        f"{len(scripts)} scripts: {counts['passed']} passed, {counts['failed']} failed, "
        f"{counts['timeout']} timed out, {skipped} cached; {wall:.1f}s wall with {args.jobs} workers"
    )
    return 0 if not failures else 1


if __name__ == "__main__":
    raise SystemExit(main())
