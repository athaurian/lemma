#!/usr/bin/env python3
"""Subset the built woff2 fonts to the characters the site actually uses.

Runs after `astro build` and rewrites dist/_astro/*.woff2 in place. The CSS
references stay valid because the file names do not change. Requires
`pyftsubset` from fontTools with woff2 support (brotli) on PATH.
"""
import glob
import os
import shutil
import subprocess
import sys

DIST = os.path.join(os.getcwd(), "dist")
TEXT_GLOBS = ("**/*.html", "data/**/*.json", "_astro/*.js", "_astro/*.css")


def used_codepoints():
    codes = set(range(32, 127)) | {0xA0}
    for pattern in TEXT_GLOBS:
        for path in glob.glob(os.path.join(DIST, pattern), recursive=True):
            with open(path, encoding="utf-8", errors="ignore") as handle:
                codes.update(ord(char) for char in handle.read())
    return codes


def main():
    if not os.path.isdir(DIST):
        print("dist not found, nothing to subset", file=sys.stderr)
        return 1
    subset = shutil.which("pyftsubset")
    if not subset:
        print("pyftsubset not found on PATH", file=sys.stderr)
        return 1
    codes = sorted(used_codepoints())
    unicodes = ",".join(f"U+{code:04X}" for code in codes)
    fonts = sorted(glob.glob(os.path.join(DIST, "_astro", "*.woff2")))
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
    print(f"fonts subset: {len(fonts)} files, {before} -> {after} bytes")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
