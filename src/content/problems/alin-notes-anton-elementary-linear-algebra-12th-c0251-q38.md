---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 38
question_label: "4.5 Exercise 7"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q38.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, show that the set of vectors is not a basis for $\mathbb{R}^3$.

a. $\{(2, -3, 1), (4, 1, 1), (0, -7, 1)\}$

b. $\{(1, 6, 4), (2, 4, -1), (-1, 2, 5)\}$

## Hint

Three vectors in $\mathbb{R}^3$ fail to be a basis exactly when they are linearly dependent.

## Solution

**a.** Since
$$2(2, -3, 1) - (4, 1, 1) = (0, -7, 1),$$
the third vector is a linear combination of the first two, so the set is linearly dependent and hence is not a basis.

**b.** The determinant of the matrix with these columns is
$$\det\begin{bmatrix} 1 & 2 & -1 \\ 6 & 4 & 2 \\ 4 & -1 & 5 \end{bmatrix} = 1(20 + 2) - 2(30 - 8) + (-1)(-6 - 16) = 22 - 44 + 22 = 0,$$
so the vectors are linearly dependent and do not form a basis.
