---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 166
question_label: "8.3 Exercise 11"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q166.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–12, determine whether the matrix transformation $T_A : \mathbb{R}^{3} \to \mathbb{R}^{3}$ is an isomorphism.

$$A = \begin{bmatrix} 0 & 1 & -1 \\ 1 & 0 & 2 \\ -1 & 1 & 0 \end{bmatrix}$$

## Hint

$T_A$ is an isomorphism exactly when $A$ is invertible.

## Solution

$$\det(A) = 0(0-2) - 1(0+2) + (-1)(1-0) = -2 - 1 = -3 \neq 0,$$
so $A$ is invertible and $T_A$ **is an isomorphism**.
