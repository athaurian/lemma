---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q107.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Show that the matrix

$$\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$

has no $LU$-decomposition.

(b) Find a $PLU$-decomposition of this matrix.

## Hint

Any elimination without row interchanges starts with the pivot in position $(1,1)$, which is zero here. For (b), interchange the rows first.

## Solution

(a) Suppose $A = LU$ with $L = \begin{bmatrix} 1 & 0 \\ l & 1 \end{bmatrix}$ (unit lower triangular) and $U = \begin{bmatrix} u_{11} & u_{12} \\ 0 & u_{22} \end{bmatrix}$ upper triangular. Then the $(1,1)$-entry of $LU$ is $u_{11}$ and the $(2,1)$-entry is $l u_{11}$. The first column of $A$ is $(0, 1)^T$, so $u_{11} = 0$ and $l u_{11} = 1$, a contradiction. Hence no $LU$-decomposition exists.

(b) Interchange the two rows with $P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. Then $PA = I$, so

$$A = P^{-1} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$$

is a $PLU$-decomposition.
