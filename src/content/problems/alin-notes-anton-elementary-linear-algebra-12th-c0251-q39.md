---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 39
question_label: "4.5 Exercise 8"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q39.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the following vectors do not form a basis for $P_2$.
$$1 - 3x + 2x^2, \quad 1 + x + 4x^2, \quad 1 - 7x$$

## Hint

Three vectors in $P_2$ are a basis exactly when their coefficient vectors are linearly independent.

## Solution

The coefficient vectors relative to $1, x, x^2$ are $(1, -3, 2)$, $(1, 1, 4)$, and $(1, -7, 0)$. Then
$$\det\begin{bmatrix} 1 & 1 & 1 \\ -3 & 1 & -7 \\ 2 & 4 & 0 \end{bmatrix} = 1(0 + 28) - 1(0 + 14) + 1(-12 - 2) = 28 - 14 - 14 = 0,$$
so the coefficient vectors are linearly dependent. Hence the polynomials are linearly dependent and do not form a basis for $P_2$.
