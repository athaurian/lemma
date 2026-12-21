---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q19.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 102)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19–20, find $T_A(\mathbf{x})$, and express your answer in matrix form.

(a) $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$; $\mathbf{x} = \begin{bmatrix} 3 \\ -2 \end{bmatrix}$

(b) $A = \begin{bmatrix} -1 & 2 & 0 \\ 3 & 1 & 5 \end{bmatrix}$; $\mathbf{x} = \begin{bmatrix} -1 \\ 1 \\ 3 \end{bmatrix}$

## Hint

Compute the matrix-vector product $A\mathbf{x}$.

## Solution

(a)
$$T_A(\mathbf{x}) = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}\begin{bmatrix} 3 \\ -2 \end{bmatrix} = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$$

(b)
$$T_A(\mathbf{x}) = \begin{bmatrix} -1 & 2 & 0 \\ 3 & 1 & 5 \end{bmatrix}\begin{bmatrix} -1 \\ 1 \\ 3 \end{bmatrix} = \begin{bmatrix} 3 \\ 13 \end{bmatrix}$$
