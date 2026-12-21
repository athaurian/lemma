---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 175
question_label: "8.3 Exercise 20"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $M_{22}$ and $P_3$ have the standard inner products given in Examples 6 and 7 of Section 6.1, then the mapping
$$\begin{bmatrix} a_0 & a_1 \\ a_2 & a_3 \end{bmatrix} \mapsto a_0 + a_1x + a_2x^{2} + a_3x^{3}$$
is an inner product space isomorphism between those spaces.

## Hint

Compute the inner product on both sides in terms of the coefficients.

## Solution

The map is linear and invertible (it is the coordinate map relative to the standard bases), hence an isomorphism.

For $A = \begin{bmatrix} a_0 & a_1 \\ a_2 & a_3 \end{bmatrix}$ and $B = \begin{bmatrix} b_0 & b_1 \\ b_2 & b_3 \end{bmatrix}$, the standard inner product on $M_{22}$ is
$$\langle A, B\rangle = a_0b_0+a_1b_1+a_2b_2+a_3b_3,$$
which is exactly the standard inner product on $P_3$ of the images
$$a_0+a_1x+a_2x^{2}+a_3x^{3} \quad \text{and} \quad b_0+b_1x+b_2x^{2}+b_3x^{3}.$$
So the map preserves inner products and is an inner product space isomorphism.
