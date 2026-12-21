---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 39)"
rubric_files: []
has_diagram: false
---

## Problem

Describe all possible reduced row echelon forms of

a. $\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$

b. $\begin{bmatrix} a & b & c & d \\ e & f & g & h \\ i & j & k & l \\ m & n & p & q \end{bmatrix}$

## Hint

Classify by the number and positions of the leading 1's. Once the pivot columns are chosen, the leading 1's occupy the first rows in order, and the remaining entries of non-pivot columns are arbitrary above the pivots and zero below them.

## Solution

Every reduced row echelon form is determined by its set of pivot columns: if the pivot columns are $j_1 < j_2 < \cdots < j_r$, then row $t$ is the unit vector with 1 in column $j_t$ (for $t \le r$), every non-pivot column has arbitrary entries in rows $1, \dots, r$ and zeros below, and rows $r+1, \dots$ are zero.

a. For a $3 \times 3$ matrix, with $\ast$ denoting an arbitrary real number:

- rank 3: $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$
- rank 2, pivot columns $\{1,2\}$: $\begin{bmatrix} 1 & 0 & \ast \\ 0 & 1 & \ast \\ 0 & 0 & 0 \end{bmatrix}$, $\{1,3\}$: $\begin{bmatrix} 1 & \ast & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$, $\{2,3\}$: $\begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$
- rank 1: $\begin{bmatrix} 1 & \ast & \ast \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 1 & \ast \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$
- rank 0: the zero matrix

b. For a $4 \times 4$ matrix the same rule applies: choose any subset of $\{1,2,3,4\}$ as pivot columns. For example, with pivot columns $\{1,3\}$:
$$\begin{bmatrix} 1 & \ast & 0 & \ast \\ 0 & 0 & 1 & \ast \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
There are $\binom{4}{0} + \binom{4}{1} + \binom{4}{2} + \binom{4}{3} + \binom{4}{4} = 16$ pivot-column patterns, each with the arbitrary entries described above.
