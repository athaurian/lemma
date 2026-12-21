---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q44.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

1. $\begin{bmatrix} -4 & 2 \\ 3 & 3 \end{bmatrix}$

## Hint

For a $2 \times 2$ matrix, $ad - bc$ is already the cofactor expansion, and a row operation can clear one entry.

## Solution

(a) Cofactor expansion along the first row: $(-4)(3) - (2)(3) = -12 - 6 = -18$.

(b) Add $\frac{3}{4}$ times row 1 to row 2. This does not change the determinant, and it gives $\begin{bmatrix} -4 & 2 \\ 0 & \frac{9}{2} \end{bmatrix}$. The determinant of this triangular matrix is $(-4)\left(\frac{9}{2}\right) = -18$.

Both methods agree: $\det = -18$.
