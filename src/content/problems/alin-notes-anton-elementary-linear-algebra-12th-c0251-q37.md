---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 37
question_label: "4.5 Exercise 6"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q37.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the following matrices form a basis for $M_{22}$.
$$\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \quad \begin{bmatrix} 1 & -1 \\ 0 & 0 \end{bmatrix}, \quad \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}, \quad \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$$

## Hint

Flatten the matrices into vectors of $\mathbb{R}^4$ and show that the determinant is nonzero.

## Solution

Flattening each matrix row by row gives
$$(1, 1, 1, 1), \quad (1, -1, 0, 0), \quad (0, -1, 1, 0), \quad (1, 0, 0, 0).$$
The determinant of the matrix with these as columns is
$$\det\begin{bmatrix} 1 & 1 & 0 & 1 \\ 1 & -1 & -1 & 0 \\ 1 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 \end{bmatrix} \neq 0.$$
The four vectors are linearly independent, and since $M_{22}$ is four-dimensional, they form a basis.
