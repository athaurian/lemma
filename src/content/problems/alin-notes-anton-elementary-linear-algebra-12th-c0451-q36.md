---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 36
question_label: "7.5 Exercise 36"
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

Working with Proofs. Use properties of the transpose and complex conjugate to prove parts (b) and (d) of Theorem 7.5.1.

## Hint

Recall $X^{*} = \overline{X}^{T}$, $\overline{X+Y} = \overline{X}+\overline{Y}$, $(X+Y)^{T} = X^{T}+Y^{T}$, and $\overline{kX} = \overline{k}\,\overline{X}$.

## Solution

**(b)** Using the conjugate and transpose of a sum,
$$(A+B)^{*} = \overline{(A+B)}^{T} = \left(\overline{A}+\overline{B}\right)^{T} = \overline{A}^{T}+\overline{B}^{T} = A^{*}+B^{*}.$$

**(d)** For a complex scalar $k$,
$$(kA)^{*} = \overline{(kA)}^{T} = \left(\overline{k}\,\overline{A}\right)^{T} = \overline{k}\,\overline{A}^{T} = \overline{k}A^{*}.$$
