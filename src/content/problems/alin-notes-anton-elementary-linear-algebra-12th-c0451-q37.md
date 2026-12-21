---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 37
question_label: "7.5 Exercise 37"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Use properties of the transpose and complex conjugate to prove parts (a) and (e) of Theorem 7.5.1.

## Hint

Use $X^{*} = \overline{X}^{T}$, $(XY)^{T} = Y^{T}X^{T}$, and $\overline{XY} = \overline{X}\,\overline{Y}$.

## Solution

**(a)** Applying the definition twice,
$$(A^{*})^{*} = \overline{\left(\overline{A}^{T}\right)}^{T} = \left(\overline{\overline{A}^{T}}\right)^{T} = \left(A^{T}\right)^{T} = A.$$

**(e)** Reversing the order under transpose and conjugation,
$$(AB)^{*} = \overline{(AB)}^{T} = \left(\overline{A}\,\overline{B}\right)^{T} = \overline{B}^{T}\overline{A}^{T} = B^{*}A^{*}.$$
