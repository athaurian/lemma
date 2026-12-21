---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q88.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 522)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $T : V \to V$ is a linear operator, and $B$ is a basis for $V$ for which

$$[T(x)]_B = \begin{bmatrix} x_1 - x_2 + x_3 \\ x_2 \\ x_1 - x_3 \end{bmatrix} \quad \text{if } [x]_B = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}.$$

Find $[T]_B$.

## Hint

$[T]_B$ is the matrix that multiplies the coordinate vector $[x]_B$ to produce $[T(x)]_B$.

## Solution

The displayed formula expresses $[T(x)]_B$ as a matrix times $[x]_B$:

$$[T(x)]_B = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & -1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}.$$

Hence

$$[T]_B = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & -1 \end{bmatrix}.$$
