---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q111.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, find the $LDU$-decomposition of $A$.

$$A = \begin{bmatrix} 3 & -12 & 6 \\ 0 & 2 & 0 \\ 6 & -28 & 13 \end{bmatrix}$$

## Hint

First find an $LU$-decomposition, then split the diagonal entries of $U$ into a diagonal factor $D$.

## Solution

Elimination without row interchanges: $m_{21} = 0$, $m_{31} = 2$ (row 3 becomes $(0, -4, 1)$), then $m_{32} = -2$ (row 3 becomes $(0, 0, 1)$). Thus

$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 2 & -2 & 1 \end{bmatrix}\begin{bmatrix} 3 & -12 & 6 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

Pulling the diagonal out of $U$:

$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 2 & -2 & 1 \end{bmatrix}\begin{bmatrix} 3 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & -4 & 2 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
