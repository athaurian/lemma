---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 36
question_label: "4.5 Exercise 5"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q36.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the following matrices form a basis for $M_{22}$.
$$\begin{bmatrix} 3 & 6 \\ 3 & -6 \end{bmatrix}, \quad \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}, \quad \begin{bmatrix} 0 & -8 \\ -12 & -4 \end{bmatrix}, \quad \begin{bmatrix} 1 & 0 \\ -1 & 2 \end{bmatrix}$$

## Hint

Flatten the four matrices into vectors of $\mathbb{R}^4$ and compute the determinant.

## Solution

Flattening each matrix row by row gives
$$(3, 6, 3, -6), \quad (0, -1, -1, 0), \quad (0, -8, -12, -4), \quad (1, 0, -1, 2).$$
The determinant of the matrix with these as columns is
$$\det\begin{bmatrix} 3 & 0 & 0 & 1 \\ 6 & -1 & -8 & 0 \\ 3 & -1 & -12 & -1 \\ -6 & 0 & -4 & 2 \end{bmatrix} \neq 0,$$
so the four vectors are linearly independent. Four linearly independent vectors in the four-dimensional space $M_{22}$ form a basis.
