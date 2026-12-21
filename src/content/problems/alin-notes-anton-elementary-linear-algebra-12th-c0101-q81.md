---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q81.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23–24, determine whether $T_A$ is invertible. If so, compute $T_A^{-1}(\mathbf{x})$.

(a) $A = \begin{bmatrix} 1 & 2 & 0 \\ 1 & 1 & 1 \\ 2 & 3 & 1 \end{bmatrix}$; $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix}$; $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}$

## Hint

$T_A$ is invertible exactly when $\det A \neq 0$, and then $T_A^{-1}(\mathbf{x}) = A^{-1}\mathbf{x}$.

## Solution

(a) Expanding along the first row,
$$\det A = 1(1 - 3) - 2(1 - 2) + 0 = -2 + 2 = 0,$$
so $T_A$ is not invertible.

(b)
$$\det A = 1(1 - 0) - 1(0 - 1) + 0 = 1 + 1 = 2 \neq 0,$$
so $T_A$ is invertible with
$$A^{-1} = \frac{1}{2}\begin{bmatrix} 1 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{bmatrix},$$
and
$$T_A^{-1}(\mathbf{x}) = A^{-1}\begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}.$$
