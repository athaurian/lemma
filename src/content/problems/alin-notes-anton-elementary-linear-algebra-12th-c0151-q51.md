---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q51.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

8. $\begin{bmatrix} -1 & -2 & -3 & -4 \\ 4 & 3 & 2 & 1 \\ 1 & 2 & 3 & 4 \\ -4 & -3 & -2 & -1 \end{bmatrix}$

## Hint

Compare row 3 with row 1 and row 4 with row 2 before expanding.

## Solution

(a) Expand along the third row, whose entries are $1, 2, 3, 4$. After deleting row 3, the remaining rows are $(-1, -2, -3, -4)$, $(4, 3, 2, 1)$, and $(-4, -3, -2, -1)$, where the first and third rows are negatives of each other. Every $3 \times 3$ minor $M_{3j}$ is therefore zero, so each term in the expansion is zero and $\det = 0$.

(b) Add row 1 to row 3 and row 2 to row 4:

$$\begin{bmatrix} -1 & -2 & -3 & -4 \\ 4 & 3 & 2 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

A matrix with a zero row has determinant zero, and the row operations used do not change the determinant.

Both methods agree: $\det = 0$.
