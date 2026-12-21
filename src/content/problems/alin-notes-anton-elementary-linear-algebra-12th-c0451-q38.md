---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 38
question_label: "7.5 Exercise 38"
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

Working with Proofs. Prove that each entry on the main diagonal of a skew-Hermitian matrix is either zero or a pure imaginary number.

## Hint

A diagonal entry satisfies $a_{jj} = -\overline{a_{jj}}$. Write $a_{jj} = x + iy$.

## Solution

If $A$ is skew-Hermitian then $A^{*} = -A$, so for each diagonal entry
$$a_{jj} = -\overline{a_{jj}}.$$
Write $a_{jj} = x+iy$ with $x, y$ real. Then $x+iy = -(x-iy) = -x+iy$, so $2x = 0$ and hence $x = 0$. Therefore $a_{jj} = iy$ is zero (when $y=0$) or a pure imaginary number.
