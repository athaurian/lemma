---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 115
question_label: "6.2 Exercise 20"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q115.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $M_{22}$ have the standard inner product. Determine whether the matrix $A$ is in the subspace spanned by the matrices $U$ and $V$.

$$A = \begin{bmatrix} -1 & 1 \\ 0 & 2 \end{bmatrix}, \quad U = \begin{bmatrix} 1 & -1 \\ 3 & 0 \end{bmatrix}, \quad V = \begin{bmatrix} 4 & 0 \\ 9 & 2 \end{bmatrix}$$

## Hint

Try to write $A = c_1U+c_2V$ entry by entry, or compare ranks.

## Solution

If $A = c_1U+c_2V$, comparing entries gives

$$c_1+4c_2 = -1, \quad -c_1 = 1, \quad 3c_1+9c_2 = 0, \quad 2c_2 = 2.$$

The second equation forces $c_1 = -1$ and the fourth $c_2 = 1$, but then $c_1+4c_2 = 3 \neq -1$. Equivalently, the matrix with columns $U$, $V$, $A$ (as vectors in $R^4$) has rank $3 > 2$. Hence $A$ is not in the subspace spanned by $U$ and $V$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q115.py` checks the rank.
