---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 189
question_label: "6.3 Exercise 39"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q189.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find vectors $x$ and $y$ in $R^2$ that are orthonormal with respect to the inner product $\langle u, v\rangle = 3u_1v_1+2u_2v_2$ but are not orthonormal with respect to the Euclidean inner product.

## Hint

Try vectors along the axes, normalized with respect to the weighted inner product.

## Solution

Take

$$x = \left(\tfrac{1}{\sqrt3}, 0\right), \quad y = \left(0, \tfrac{1}{\sqrt2}\right).$$

Then $\langle x,y\rangle = 0$, $\langle x,x\rangle = 3\cdot\tfrac13 = 1$, and $\langle y,y\rangle = 2\cdot\tfrac12 = 1$, so the pair is orthonormal for the weighted inner product. But their Euclidean norms are $\tfrac{1}{\sqrt3}$ and $\tfrac{1}{\sqrt2}$, not $1$, so they are not orthonormal for the Euclidean inner product.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q189.py` checks both claims.
