---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 36
question_label: "4"
points: null
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q36.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 3"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q35"
has_diagram: false
has_illegible: false
---

## Problem

Find the $LDU$-decomposition of the matrix $A$ in Exercise 3.

## Hint

Exercise 3 gives $A = LU$. Pull the diagonal of $U$ out as $D$, leaving a unit upper triangular factor.

## Solution

Exercise 3 gives
$$
A = LU = \begin{bmatrix} 1 & 0 & 0 \\ 1/2 & 1 & 0 \\ 1/2 & 1/2 & 1 \end{bmatrix}\begin{bmatrix} 2 & 4 & 6 \\ 0 & 2 & 4 \\ 0 & 0 & 2 \end{bmatrix}.
$$
Write $U = DU'$ with $D = \operatorname{diag}(2,2,2)$ and
$$
U' = D^{-1}U = \begin{bmatrix} 1/2 & 0 & 0 \\ 0 & 1/2 & 0 \\ 0 & 0 & 1/2 \end{bmatrix}\begin{bmatrix} 2 & 4 & 6 \\ 0 & 2 & 4 \\ 0 & 0 & 2 \end{bmatrix} = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}.
$$
Thus
$$
A = \begin{bmatrix} 1 & 0 & 0 \\ 1/2 & 1 & 0 \\ 1/2 & 1/2 & 1 \end{bmatrix}\begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}.
$$
