---
id: "dm1-slides-fungsi-q10"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Fungsi"
paper_slug: "dm1-slides-fungsi"
question_number: 10
question_label: "Latihan (slide 20)"
points: null
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-fungsi-q10.py"
source_files:
  - "md_01/slides/fungsi.pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints no answer, so both compositions were expanded and compared with the verification script."
---

## Problem

Misal, $f, g \colon \mathbb{R} \to \mathbb{R}$, dengan $f(x) = 2x + 3$ dan $g(x) = 3x + 2$.

Apakah $(f \circ g)(x) = (g \circ f)(x)$?

## Hint

Composition is not commutative in general. Compute each composition separately by substituting the inner function into the outer one, then compare the two linear expressions.

## Solution

$$(f \circ g)(x) = f(g(x)) = f(3x + 2) = 2(3x + 2) + 3 = 6x + 7.$$

$$(g \circ f)(x) = g(f(x)) = g(2x + 3) = 3(2x + 3) + 2 = 6x + 11.$$

The two results differ, $6x + 7 \neq 6x + 11$, so

$$\boxed{(f \circ g)(x) \neq (g \circ f)(x)}.$$

This shows that composition of functions is not commutative in general.
