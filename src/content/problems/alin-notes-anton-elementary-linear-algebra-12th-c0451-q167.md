---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 167
question_label: "8.3 Exercise 12"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q167.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–12, determine whether the matrix transformation $T_A : \mathbb{R}^{3} \to \mathbb{R}^{3}$ is an isomorphism.

$$A = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 0 & 2 \\ -1 & 1 & 0 \end{bmatrix}$$

## Hint

Look at the first and third rows.

## Solution

The first row is the negative of the third row, so the rows are dependent and $\det(A) = 0$. Hence $A$ is not invertible and $T_A$ is **not an isomorphism** (for example $T_A(1,1,0) = (0,0,0)$, so it is not one-to-one).
