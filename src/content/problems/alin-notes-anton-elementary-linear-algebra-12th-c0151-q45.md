---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q45.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

2. $\begin{bmatrix} 7 & -1 \\ -2 & -6 \end{bmatrix}$

## Hint

For a $2 \times 2$ matrix, $ad - bc$ is already the cofactor expansion, and a row operation can clear one entry.

## Solution

(a) Cofactor expansion along the first row: $(7)(-6) - (-1)(-2) = -42 - 2 = -44$.

(b) Add $\frac{2}{7}$ times row 1 to row 2. The determinant is unchanged and the matrix becomes $\begin{bmatrix} 7 & -1 \\ 0 & -\frac{44}{7} \end{bmatrix}$, whose determinant is $7\left(-\frac{44}{7}\right) = -44$.

Both methods agree: $\det = -44$.
