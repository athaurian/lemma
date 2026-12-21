---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 154
question_label: "8.2 Exercise T1"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q154.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Technology. Consider the matrix transformation $T_A : \mathbb{R}^{3} \to \mathbb{R}^{4}$, where
$$A = \begin{bmatrix} .23 & -.02 & .67 \\ 1.12 & .10 & .44 \\ -.03 & .11 & .12 \\ .09 & -.68 & .83 \end{bmatrix}.$$
Use Theorem 8.2.3 to determine whether $T_A$ is one-to-one.

## Hint

$T_A$ is one-to-one exactly when the three columns of $A$ are linearly independent.

## Solution

The columns of $A$ are linearly independent (the leading $3 \times 3$ block has determinant $\approx 0.07913 \neq 0$), so $\operatorname{rank}(A) = 3$, equal to the number of columns. By Theorem 8.2.3(a), $T_A$ is one-to-one.
