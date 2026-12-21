---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 135
question_label: "6.2 Exercise 40"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q135.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

As shown in the figure below, the vectors $u = (1,\sqrt3)$ and $v = (-1,\sqrt3)$ have norm 2 and an angle of $60^\circ$ between them relative to the Euclidean inner product. Find a weighted Euclidean inner product with respect to which $u$ and $v$ are orthogonal unit vectors.

## Hint

Write $\langle u,v\rangle = w_1u_1v_1+w_2u_2v_2$ and impose $\langle u,v\rangle = 0$ plus $\langle u,u\rangle = \langle v,v\rangle = 1$.

## Solution

Let $\langle x,y\rangle = w_1x_1y_1+w_2x_2y_2$. Orthogonality of $u$ and $v$ requires

$$-w_1+3w_2 = 0 \implies w_1 = 3w_2.$$

The unit conditions give $w_1+3w_2 = 1$ (the same for both vectors), so $6w_2 = 1$: $w_2 = 1/6$ and $w_1 = 1/2$. Hence

$$\langle x,y\rangle = \tfrac12 x_1y_1 + \tfrac16 x_2y_2.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q135.py` checks orthogonality and unit length.
