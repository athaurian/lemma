---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 155
question_label: "6.3 Exercise 5"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q155.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, show that the column vectors of $A$ form an orthogonal basis for the column space of $A$ with respect to the Euclidean inner product, and then find an orthonormal basis for that column space.

$$A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 5 \\ -1 & 2 & 0 \end{bmatrix}$$

## Hint

Compute the dot products of the columns, then divide each column by its norm.

## Solution

The columns are $c_1 = (1,0,-1)$, $c_2 = (2,0,2)$, $c_3 = (0,5,0)$. They are pairwise orthogonal:

$$c_1\cdot c_2 = 2+0-2 = 0, \quad c_1\cdot c_3 = 0, \quad c_2\cdot c_3 = 0.$$

Their norms are $\|c_1\| = \sqrt2$, $\|c_2\| = \sqrt8 = 2\sqrt2$, $\|c_3\| = 5$, so an orthonormal basis is

$$\left\{\left(\tfrac{1}{\sqrt2},0,-\tfrac{1}{\sqrt2}\right), \left(\tfrac{1}{\sqrt2},0,\tfrac{1}{\sqrt2}\right), (0,1,0)\right\}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q155.py` checks orthogonality and unit length.
