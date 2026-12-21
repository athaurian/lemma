---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 33
question_label: "1"
points: null
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q33.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find an $LU$-decomposition of $A = \begin{bmatrix} -6 & 2 \\ 6 & 0 \end{bmatrix}$.

## Hint

Use the elementary row operation $R_2 \leftarrow R_2 + R_1$ to eliminate the entry $6$ below the pivot $-6$, then read $L$ off from the multiplier.

## Solution

Reduce $A$ to upper triangular form with one row operation:
$$
\begin{bmatrix} -6 & 2 \\ 6 & 0 \end{bmatrix} \xrightarrow{R_2 \leftarrow R_2 + R_1} \begin{bmatrix} -6 & 2 \\ 0 & 2 \end{bmatrix} = U.
$$
The multiplier is $-1$ (the row operation adds $1$ times row $1$ to row $2$), so
$$
L = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}.
$$
Check:
$$
LU = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} -6 & 2 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} -6 & 2 \\ 6 & -2 + 2 \end{bmatrix} = \begin{bmatrix} -6 & 2 \\ 6 & 0 \end{bmatrix} = A.
$$
