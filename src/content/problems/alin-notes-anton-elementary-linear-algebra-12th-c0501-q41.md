---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q41.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 7-8, find the standard matrix for a single operator that performs the stated succession of operations.

(a) Compresses by a factor of $\frac{1}{2}$ in the $x$-direction, then expands by a factor of 5 in the $y$-direction.

(b) Expands by a factor of 5 in the $y$-direction, then shears by a factor of 2 in the $y$-direction.

(c) Reflects about $y = x$, then rotates through an angle of $180^\circ$ about the origin.

## Hint

If the operations have matrices $A_1$ and $A_2$ and $A_1$ is performed first, the combined matrix is $A_2A_1$.

## Solution

(a) $\begin{bmatrix} 1 & 0 \\ 0 & 5 \end{bmatrix}\begin{bmatrix} 1/2 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1/2 & 0 \\ 0 & 5 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 5 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 2 & 5 \end{bmatrix}$

(c) $\begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}$
