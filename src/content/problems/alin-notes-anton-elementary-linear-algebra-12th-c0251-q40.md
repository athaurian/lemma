---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 40
question_label: "4.5 Exercise 9"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q40.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the following matrices do not form a basis for $M_{22}$.
$$\begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}, \quad \begin{bmatrix} 2 & -2 \\ 3 & 2 \end{bmatrix}, \quad \begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix}, \quad \begin{bmatrix} 0 & -1 \\ 1 & 1 \end{bmatrix}$$

## Hint

Four matrices in the four-dimensional space $M_{22}$ fail to be a basis exactly when they are linearly dependent, which you can detect from the determinant of their flattened vectors.

## Solution

Flattening the matrices row by row gives the vectors
$$(1, 0, 1, 1), \quad (2, -2, 3, 2), \quad (1, -1, 1, 0), \quad (0, -1, 1, 1).$$
The determinant of the matrix with these as columns is
$$\det\begin{bmatrix} 1 & 2 & 1 & 0 \\ 0 & -2 & -1 & -1 \\ 1 & 3 & 1 & 1 \\ 1 & 2 & 0 & 1 \end{bmatrix} = 0,$$
so the four matrices are linearly dependent and do not form a basis.
