---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 30
question_label: "T1"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q30.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 204)"
rubric_files: []
has_diagram: false
---

## Problem

Find the general solution of the homogeneous linear system
$$\begin{bmatrix} 2 & 6 & -4 & 0 & 4 & 0 \\ 0 & 0 & 1 & 2 & 0 & 3 \\ 6 & 18 & -15 & -6 & 12 & -9 \\ 1 & 3 & 0 & 4 & 2 & 9 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \\ x_5 \\ x_6 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \\ 0 \end{bmatrix}$$
and confirm that each solution vector is orthogonal to every row vector of the coefficient matrix in accordance with Theorem 3.4.3.

## Hint

Reduce the coefficient matrix to reduced row echelon form, then read the free variables off the nonpivot columns.

## Solution

Reducing the coefficient matrix gives
$$\begin{bmatrix} 1 & 3 & 0 & 4 & 2 & 0 \\ 0 & 0 & 1 & 2 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$
The pivot columns are 1, 3, and 6, so $x_2 = r$, $x_4 = s$, $x_5 = t$ are free, and
$$x_1 = -3r - 4s - 2t, \quad x_3 = -2s, \quad x_6 = 0.$$
Hence
$$\mathbf{x} = (-3r - 4s - 2t,\ r,\ -2s,\ s,\ t,\ 0).$$
Each row of the coefficient matrix dots with $\mathbf{x}$ to zero. For example, $(2, 6, -4, 0, 4, 0) \cdot \mathbf{x} = 2(-3r - 4s - 2t) + 6r - 4(-2s) + 4t = 0$, and similarly for the other three rows.
