---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q105.py"
references:
  - kind: example
    label: "Example 2, Section 9.1"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 527
    excerpt: "$\begin{bmatrix} 2 & 6 & 2 \\ -3 & -8 & 0 \\ 4 & 9 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 0 & 0 \\ -3 & 1 & 0 \\ 4 & -3 & 7 \end{bmatrix}\begin{bmatrix} 1 & 3 & 1 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{bmatrix}$"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-8, an $LU$-decomposition of a matrix $A$ is given.

(a) Compute $L^{-1}$ and $U^{-1}$.

(b) Use the result in part (a) to find the inverse of $A$.

The $LU$-decomposition obtained in Example 2.

## Hint

From Example 2, $A = \begin{bmatrix} 2 & 6 & 2 \\ -3 & -8 & 0 \\ 4 & 9 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 0 & 0 \\ -3 & 1 & 0 \\ 4 & -3 & 7 \end{bmatrix}\begin{bmatrix} 1 & 3 & 1 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{bmatrix}$.

## Solution

(a) Inverting the triangular factors:

$$L^{-1} = \begin{bmatrix} 1/2 & 0 & 0 \\ 3/2 & 1 & 0 \\ 5/14 & 3/7 & 1/7 \end{bmatrix}, \qquad U^{-1} = \begin{bmatrix} 1 & -3 & 8 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{bmatrix}.$$

(b) Since $A = LU$,

$$A^{-1} = U^{-1}L^{-1} = \begin{bmatrix} 1 & -3 & 8 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1/2 & 0 & 0 \\ 3/2 & 1 & 0 \\ 5/14 & 3/7 & 1/7 \end{bmatrix} = \begin{bmatrix} -8/7 & 3/7 & 8/7 \\ 3/7 & -2/7 & -3/7 \\ 5/14 & 3/7 & 1/7 \end{bmatrix}.$$
