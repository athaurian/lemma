---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 156
question_label: "6.3 Exercise 6"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q156.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, show that the column vectors of $A$ form an orthogonal basis for the column space of $A$ with respect to the Euclidean inner product, and then find an orthonormal basis for that column space.

$$A = \begin{bmatrix} 1/5 & -1/2 & 1/3 \\ 1/5 & 1/2 & 1/3 \\ 1/5 & 0 & -2/3 \end{bmatrix}$$

## Hint

The columns are already pairwise orthogonal, so only their norms remain to be computed.

## Solution

The columns are $c_1 = \tfrac15(1,1,1)$, $c_2 = \tfrac12(-1,1,0)$, $c_3 = \tfrac13(1,1,-2)$. Pairwise dot products:

$$c_1\cdot c_2 = \tfrac1{10}(-1+1+0) = 0, \quad c_1\cdot c_3 = \tfrac1{15}(1+1-2) = 0, \quad c_2\cdot c_3 = \tfrac16(-1+1+0) = 0.$$

Their norms are $\|c_1\| = \tfrac{\sqrt3}{5}$, $\|c_2\| = \tfrac{1}{\sqrt2}$, $\|c_3\| = \tfrac{\sqrt6}{3}$, so an orthonormal basis is

$$\left\{\tfrac{1}{\sqrt3}(1,1,1),\ \tfrac{1}{\sqrt2}(-1,1,0),\ \tfrac{1}{\sqrt6}(1,1,-2)\right\}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q156.py` checks orthogonality and unit length.
