---
id: "dm1-slides-pembuktian-injective-dan-surjective-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Pembuktian Injective dan Surjective"
paper_slug: "dm1-slides-pembuktian-injective-dan-surjective"
question_number: 3
question_label: "Contoh 3"
points: null
language: "mixed"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-pembuktian-injective-dan-surjective-q03.py"
source_files:
  - "md_01/slides/pembuktian_injective_dan_surjective.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (page 5 of 6). The deck prints no academic year, term, or point weights."
  - "The page body is a raster image with no text layer. The wording was read with Tesseract OCR of the rendered page, and the preimage formula was cross-checked with SymPy."
---

## Problem

**Contoh 3 (Pembuktian bahwa $f(x)$ surjektif)**

Is the function $f(x) = x + 1$ from the set of integers to the set of integers onto?

## Hint

For an arbitrary integer $y$ in the codomain, solve $f(x) = y$ for $x$ and check that the result is an integer in the domain.

## Solution

This function is onto, because for every integer $y$ there is an integer $x$ such that $f(x) = y$. To see this, note that $f(x) = y$ if and only if $x + 1 = y$, which holds if and only if $x = y - 1$. (Note that $y - 1$ is also an integer, and so, is in the domain of $f$.)
