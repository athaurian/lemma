---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 35
question_label: "3"
points: null
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q35.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find an $LU$-decomposition of $A = \begin{bmatrix} 2 & 4 & 6 \\ 1 & 4 & 7 \\ 1 & 3 & 7 \end{bmatrix}$.

## Hint

Carry out Gaussian elimination without row interchanges, recording each multiplier in the corresponding entry of the unit lower triangular matrix $L$.

## Solution

Eliminate below the first pivot $2$:
$$
R_2 \leftarrow R_2 - \tfrac{1}{2}R_1: \quad \begin{bmatrix} 2 & 4 & 6 \\ 0 & 2 & 4 \\ 1 & 3 & 7 \end{bmatrix}, \qquad
R_3 \leftarrow R_3 - \tfrac{1}{2}R_1: \quad \begin{bmatrix} 2 & 4 & 6 \\ 0 & 2 & 4 \\ 0 & 1 & 4 \end{bmatrix}.
$$
Then eliminate below the second pivot $2$:
$$
R_3 \leftarrow R_3 - \tfrac{1}{2}R_2: \quad \begin{bmatrix} 2 & 4 & 6 \\ 0 & 2 & 4 \\ 0 & 0 & 2 \end{bmatrix} = U.
$$
The multipliers, with signs, form $L$:
$$
L = \begin{bmatrix} 1 & 0 & 0 \\ 1/2 & 1 & 0 \\ 1/2 & 1/2 & 1 \end{bmatrix}.
$$
Check:
$$
LU = \begin{bmatrix} 1 & 0 & 0 \\ 1/2 & 1 & 0 \\ 1/2 & 1/2 & 1 \end{bmatrix}\begin{bmatrix} 2 & 4 & 6 \\ 0 & 2 & 4 \\ 0 & 0 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 4 & 6 \\ 1 & 4 & 7 \\ 1 & 3 & 7 \end{bmatrix} = A.
$$
