---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 155
question_label: "8.2 Exercise T2"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q155.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Technology. Consider the matrix transformation $T_B : \mathbb{R}^{4} \to \mathbb{R}^{3}$, where
$$B = \begin{bmatrix} .52 & .42 & .91 & -.05 \\ -.01 & 1.11 & .37 & .78 \\ .21 & .73 & -.32 & .24 \end{bmatrix}.$$
Use Theorem 8.2.3 to determine whether $T_B$ is onto.

## Hint

$T_B$ is onto exactly when the columns of $B$ span $\mathbb{R}^{3}$, that is, when $\operatorname{rank}(B) = 3$.

## Solution

The first three columns are independent (the determinant of the $3 \times 3$ block is $\approx -0.51263 \neq 0$), so $\operatorname{rank}(B) = 3$, equal to the number of rows. Hence the columns span $\mathbb{R}^{3}$ and, by Theorem 8.2.3(b), $T_B$ is onto.
