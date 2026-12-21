---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q80.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23–24, determine whether $T_A$ is invertible. If so, compute $T_A^{-1}(\mathbf{x})$.

(a) $A = \begin{bmatrix} 1 & 2 \\ 1 & 1 \end{bmatrix}$; $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$; $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$

## Hint

$T_A$ is invertible exactly when $\det A \neq 0$, and then $T_A^{-1}(\mathbf{x}) = A^{-1}\mathbf{x}$.

## Solution

(a) $\det A = 1 - 2 = -1 \neq 0$, so $T_A$ is invertible with
$$A^{-1} = \begin{bmatrix} -1 & 2 \\ 1 & -1 \end{bmatrix},\qquad T_A^{-1}(\mathbf{x}) = A^{-1}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 3 \\ -1 \end{bmatrix}.$$

(b) $\det A = 1 - 1 = 0$, so $T_A$ is not invertible.
