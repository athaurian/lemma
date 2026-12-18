---
id: "dm1-slides-pembuktian-injective-dan-surjective-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Pembuktian Injective dan Surjective"
paper_slug: "dm1-slides-pembuktian-injective-dan-surjective"
question_number: 1
question_label: "Contoh 1"
points: null
language: "mixed"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-pembuktian-injective-dan-surjective-q01.py"
source_files:
  - "md_01/slides/pembuktian_injective_dan_surjective.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (page 3 of 6). The deck prints no academic year, term, or point weights."
  - "The page body is a raster image with no text layer. The wording was read with Tesseract OCR of the rendered page, and the algebra was cross-checked with SymPy."
---

## Problem

**Contoh 1 (Pembuktian bahwa $f(x)$ injektif)**

Determine whether the function $f(x) = x + 1$ from the set of real numbers to itself is one-to-one.

## Hint

To show that $f$ is one-to-one, take arbitrary reals $x$ and $y$ with $f(x) = f(y)$ and simplify until $x = y$ appears.

## Solution

Suppose that $x$ and $y$ are real numbers with $f(x) = f(y)$, so that $x + 1 = y + 1$. Subtracting $1$ from both sides gives $x = y$. Hence, $f(x) = x + 1$ is a one-to-one function from $\mathbb{R}$ to $\mathbb{R}$.
