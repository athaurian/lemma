---
id: "dm1-slides-pembuktian-injective-dan-surjective-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Pembuktian Injective dan Surjective"
paper_slug: "dm1-slides-pembuktian-injective-dan-surjective"
question_number: 4
question_label: "Contoh 4"
points: null
language: "mixed"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-pembuktian-injective-dan-surjective-q04.py"
source_files:
  - "md_01/slides/pembuktian_injective_dan_surjective.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (page 6 of 6). The deck prints no academic year, term, or point weights."
  - "The page body is a raster image with no text layer. The wording was read with Tesseract OCR of the rendered page. The exponent of $x^2$ is OCR-unstable but fixed by the printed equation $x^2 = -1$, which has no integer solution, and it was cross-checked with SymPy."
---

## Problem

**Contoh 4 (Pembuktian $f(x)$ tidak surjektif)**

Is the function $f(x) = x^2$ from the set of integers to the set of integers onto?

## Hint

A single element of the codomain with no preimage disproves surjectivity: look for an integer that is not a perfect square.

## Solution

The function $f$ is not onto because there is no integer $x$ with $x^2 = -1$, for instance.
