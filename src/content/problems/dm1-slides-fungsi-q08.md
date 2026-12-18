---
id: "dm1-slides-fungsi-q08"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Fungsi"
paper_slug: "dm1-slides-fungsi"
question_number: 8
question_label: "Contoh (slide 16)"
points: null
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-fungsi-q08.py"
source_files:
  - "md_01/slides/fungsi.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints no answers, so the results were expanded and checked with the verification script."
---

## Problem

Contoh:

$$f(x) = x^{2} \quad \text{and} \quad g(x) = x - x^{2}$$

- $(f+g)(x) =$
- $(f.g)(x) =$

## Hint

The sum and the product of two functions are computed pointwise. Substitute the formulas of $f$ and $g$ at $x$, then simplify.

## Solution

**Sum.**

$$(f+g)(x) = f(x) + g(x) = x^{2} + (x - x^{2}) = \boxed{x}.$$

**Product.**

$$(f.g)(x) = f(x) \cdot g(x) = x^{2}(x - x^{2}) = \boxed{x^{3} - x^{4}}.$$
