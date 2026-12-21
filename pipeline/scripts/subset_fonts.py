#!/usr/bin/env python3
"""Subset the built woff2 fonts to the characters the site actually uses.

Runs after `astro build` and rewrites dist/_astro/*.woff2 in place. The CSS
references stay valid because the file names do not change. Requires
`pyftsubset` from fontTools with woff2 support (brotli) on PATH.

Subsetted fonts are cached in .cache/fonts, keyed by the used codepoints and
the source font bytes, so an unchanged text corpus skips the subsetting.
"""
import glob
import hashlib
import json
import os
import shutil
import subprocess
import sys

DIST = os.path.join(os.getcwd(), "dist")
CACHE = os.path.join(os.getcwd(), ".cache", "fonts")
WEB_GLOBS = ("**/*.html", "_astro/*.js", "_astro/*.css")
FULL_GLOBS = ("**/*.html", "data/**/*.json", "_astro/*.js", "_astro/*.css")


def used_codepoints():
    codes = set(range(32, 127)) | {0xA0}
    root = ".cache/site-data-subset" if os.environ.get("LEMMA_SUBSET") == "1" else ".cache/site-data"
    cached = os.path.join(os.getcwd(), root, "codepoints.json")
    patterns = FULL_GLOBS
    if os.path.exists(cached):
        with open(cached, encoding="utf-8") as handle:
            codes.update(int(code) for code in json.load(handle))
        patterns = WEB_GLOBS
    for pattern in patterns:
        for path in glob.glob(os.path.join(DIST, pattern), recursive=True):
            with open(path, encoding="utf-8", errors="ignore") as handle:
                codes.update(ord(char) for char in handle.read())
    return codes


def cache_key(fonts, codes):
    digest = hashlib.sha256()
    for code in codes:
        digest.update(f"U+{code:04X},".encode())
    for font in fonts:
        digest.update(os.path.basename(font).encode())
        with open(font, "rb") as handle:
            digest.update(handle.read())
    return digest.hexdigest()[:16]


def restore(cached, fonts):
    names = {os.path.basename(font) for font in fonts}
    if set(os.listdir(cached)) != names:
        return False
    for name in names:
        shutil.copyfile(os.path.join(cached, name), os.path.join(DIST, "_astro", name))
    return True


def store(cached, fonts):
    tmp = cached + ".tmp"
    shutil.rmtree(tmp, ignore_errors=True)
    os.makedirs(tmp)
    for font in fonts:
        shutil.copyfile(font, os.path.join(tmp, os.path.basename(font)))
    try:
        os.rename(tmp, cached)
    except OSError:
        shutil.rmtree(tmp, ignore_errors=True)


def main():
    if not os.path.isdir(DIST):
        print("dist not found, nothing to subset", file=sys.stderr)
        return 1
    codes = sorted(used_codepoints())
    fonts = sorted(glob.glob(os.path.join(DIST, "_astro", "*.woff2")))
    if not fonts:
        print("no fonts to subset", file=sys.stderr)
        return 1
    key = cache_key(fonts, codes)
    cached = os.path.join(CACHE, key)
    if os.path.isdir(cached) and restore(cached, fonts):
        print(f"fonts subset: cache hit {key}")
        return 0
    subset = shutil.which("pyftsubset")
    if not subset:
        print("pyftsubset not found on PATH", file=sys.stderr)
        return 1
    unicodes = ",".join(f"U+{code:04X}" for code in codes)
    before = after = 0
    for font in fonts:
        before += os.path.getsize(font)
        tmp = font + ".subset"
        result = subprocess.run(
            [
                subset,
                font,
                f"--unicodes={unicodes}",
                "--flavor=woff2",
                "--layout-features=*",
                "--notdef-glyph",
                "--notdef-outline",
                "--recommended-glyphs",
                f"--output-file={tmp}",
            ],
            capture_output=True,
            text=True,
        )
        if result.returncode != 0:
            print(result.stderr, file=sys.stderr)
            if os.path.exists(tmp):
                os.remove(tmp)
            return 1
        os.replace(tmp, font)
        after += os.path.getsize(font)
    store(cached, fonts)
    print(f"fonts subset: {len(fonts)} files, {before} -> {after} bytes")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
