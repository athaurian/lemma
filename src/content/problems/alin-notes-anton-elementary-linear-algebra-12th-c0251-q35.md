---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 35
question_label: "4.5 Exercise 4"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q35.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the following polynomials form a basis for $P_3$.
$$1 + x, \quad 1 - x, \quad 1 - x^2, \quad 1 - x^3$$

## Hint

Write the coefficient vectors relative to $1, x, x^2, x^3$ and compute the determinant.

## Solution

The coefficient vectors relative to $1, x, x^2, x^3$ are
$$(1, 1, 0, 0), \quad (1, -1, 0, 0), \quad (1, 0, -1, 0), \quad (1, 0, 0, -1).$$
The matrix with these as columns is
$$A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & -1 & 0 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -1 \end{bmatrix}, \qquad \det(A) = -2 \neq 0.$$
Since $A$ is invertible, the polynomials are linearly independent and span $P_3$, so they form a basis.
