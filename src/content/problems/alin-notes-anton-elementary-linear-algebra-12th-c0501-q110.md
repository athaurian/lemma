---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q110.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, find the $LDU$-decomposition of $A$.

$$A = \begin{bmatrix} 2 & 2 \\ 4 & 1 \end{bmatrix}$$

## Hint

First find an $LU$-decomposition, then split the diagonal entries of $U$ into a diagonal factor $D$.

## Solution

Elimination gives $m_{21} = 2$ and $R_2 - 2R_1 = (0, -3)$, so

$$A = LU = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 2 & 2 \\ 0 & -3 \end{bmatrix}.$$

Pulling the diagonal out of $U$: $U = \begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$. Hence

$$A = LDU = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.$$
