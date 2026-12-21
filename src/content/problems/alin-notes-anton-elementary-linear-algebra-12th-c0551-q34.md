---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 34
question_label: "2"
points: null
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q34.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 1"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q33"
has_diagram: false
has_illegible: false
---

## Problem

Find the $LDU$-decomposition of the matrix $A$ in Exercise 1.

## Hint

Start from the $LU$-decomposition of Exercise 1 and factor the diagonal entries of $U$ into a diagonal matrix $D$, so that the remaining upper triangular factor has $1$'s on its diagonal.

## Solution

Exercise 1 gives
$$
A = LU = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} -6 & 2 \\ 0 & 2 \end{bmatrix}.
$$
Write $U = D U'$ with $D = \operatorname{diag}(-6, 2)$ and
$$
U' = D^{-1}U = \begin{bmatrix} -1/6 & 0 \\ 0 & 1/2 \end{bmatrix}\begin{bmatrix} -6 & 2 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 1 & -1/3 \\ 0 & 1 \end{bmatrix}.
$$
Then
$$
A = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} -6 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & -1/3 \\ 0 & 1 \end{bmatrix},
$$
where $L$ is unit lower triangular, $D$ is diagonal, and $U'$ is unit upper triangular.
