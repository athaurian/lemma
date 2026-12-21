---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 80
question_label: "4.6 Exercise 15"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q80.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The vectors $\mathbf{v}_1 = (1, -2, 3)$ and $\mathbf{v}_2 = (0, 5, -3)$ are linearly independent. Enlarge $\{\mathbf{v}_1, \mathbf{v}_2\}$ to a basis for $\mathbb{R}^3$.

## Hint

Add the standard vector $\mathbf{e}_1$ and check the determinant.

## Solution

Add $\mathbf{e}_1 = (1, 0, 0)$:
$$\det\begin{bmatrix} 1 & 0 & 1 \\ -2 & 5 & 0 \\ 3 & -3 & 0 \end{bmatrix} = -9 \neq 0.$$
The three vectors are linearly independent and hence form a basis for $\mathbb{R}^3$.
