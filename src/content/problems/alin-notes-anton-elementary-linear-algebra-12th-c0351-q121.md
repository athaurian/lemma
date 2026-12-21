---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 121
question_label: "6.2 Exercise 26"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q121.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $P_3$ have the standard inner product, and let

$$p = -1 - x + 2x^2 + 4x^3.$$

Determine whether the polynomial $p$ is orthogonal to the subspace spanned by the polynomials $w_1 = 2 - x^2 + x^3$ and $w_2 = 4x - 2x^2 + 2x^3$.

## Hint

Check the inner products of $p$ with $w_1$ and $w_2$ separately.

## Solution

Using coefficient vectors,

$$\langle p,w_1\rangle = (-1)(2)+0+2(-1)+4(1) = -2+0-2+4 = 0,$$

$$\langle p,w_2\rangle = (-1)(0)+(-1)(4)+2(-2)+4(2) = 0-4-4+8 = 0.$$

Both are zero, so $p$ is orthogonal to the subspace spanned by $w_1$ and $w_2$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q121.py` checks both inner products.
