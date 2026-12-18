---
id: "dm1-slides-pembuktian-injective-dan-surjective-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Pembuktian Injective dan Surjective"
paper_slug: "dm1-slides-pembuktian-injective-dan-surjective"
question_number: 2
question_label: "Contoh 2"
points: null
language: "mixed"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-pembuktian-injective-dan-surjective-q02.py"
source_files:
  - "md_01/slides/pembuktian_injective_dan_surjective.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (page 4 of 6). The deck prints no academic year, term, or point weights."
  - "The page body is a raster image with no text layer. The wording was read with Tesseract OCR of the rendered page. The exponent of $x^2$ is OCR-unstable but fixed by the printed witness $f(1) = f(-1) = 1$ and by the page title (tidak injektif), and it was cross-checked with SymPy."
---

## Problem

**Contoh 2 (Pembuktian bahwa $f(x)$ tidak injektif)**

Determine whether the function $f(x) = x^2$ from the set of integers to the set of integers is one-to-one.

## Hint

A single counterexample disproves injectivity: find two different integers with the same square.

## Solution

The function $f(x) = x^2$ is not one-to-one because, for instance, $f(1) = f(-1) = 1$, but $1 \ne -1$.
