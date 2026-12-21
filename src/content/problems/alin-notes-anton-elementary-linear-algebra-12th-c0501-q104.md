---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q104.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-8, an $LU$-decomposition of a matrix $A$ is given.

(a) Compute $L^{-1}$ and $U^{-1}$.

(b) Use the result in part (a) to find the inverse of $A$.

$$A = \begin{bmatrix} 2 & -1 & 3 \\ 4 & 2 & 1 \\ -6 & -1 & 2 \end{bmatrix}$$

$$A = LU = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -3 & -1 & 1 \end{bmatrix}\begin{bmatrix} 2 & -1 & 3 \\ 0 & 4 & -5 \\ 0 & 0 & 6 \end{bmatrix}$$

## Hint

Invert the two triangular factors, then use $A^{-1} = U^{-1}L^{-1}$.

## Solution

(a)

$$L^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}, \qquad U^{-1} = \begin{bmatrix} 1/2 & 1/8 & -7/48 \\ 0 & 1/4 & 5/24 \\ 0 & 0 & 1/6 \end{bmatrix}.$$

(b) Since $A = LU$,

$$A^{-1} = U^{-1}L^{-1} = \begin{bmatrix} 1/2 & 1/8 & -7/48 \\ 0 & 1/4 & 5/24 \\ 0 & 0 & 1/6 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 5/48 & -1/48 & -7/48 \\ -7/24 & 11/24 & 5/24 \\ 1/6 & 1/6 & 1/6 \end{bmatrix}.$$
