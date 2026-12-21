---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q50.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, evaluate the determinant of the given matrix by (a) cofactor expansion and (b) using elementary row operations to introduce zeros into the matrix.

7. $\begin{bmatrix} 3 & 6 & 0 & 1 \\ -2 & 3 & 1 & 4 \\ 1 & 0 & -1 & 1 \\ -9 & 2 & -2 & 2 \end{bmatrix}$

## Hint

For (a) expand along the first row, which contains a zero. For (b) clear the first column below the leading $3$.

## Solution

(a) Expanding along the first row,

$$\det = 3M_{11} - 6M_{12} + 0 - 1M_{14},$$

where

$$M_{11} = \begin{vmatrix} 3 & 1 & 4 \\ 0 & -1 & 1 \\ 2 & -2 & 2 \end{vmatrix} = 10, \quad M_{12} = \begin{vmatrix} -2 & 1 & 4 \\ 1 & -1 & 1 \\ -9 & -2 & 2 \end{vmatrix} = -55, \quad M_{14} = \begin{vmatrix} -2 & 3 & 1 \\ 1 & 0 & -1 \\ -9 & 2 & -2 \end{vmatrix} = 31.$$

So $\det = 3(10) - 6(-55) - 31 = 30 + 330 - 31 = 329$.

(b) Apply $R_2 \to R_2 + \frac{2}{3}R_1$, $R_3 \to R_3 - \frac{1}{3}R_1$, $R_4 \to R_4 + 3R_1$:

$$\begin{bmatrix} 3 & 6 & 0 & 1 \\ 0 & 7 & 1 & \frac{14}{3} \\ 0 & -2 & -1 & \frac{2}{3} \\ 0 & 20 & -2 & 5 \end{bmatrix}.$$

Then $R_3 \to R_3 + \frac{2}{7}R_2$ and $R_4 \to R_4 - \frac{20}{7}R_2$:

$$\begin{bmatrix} 3 & 6 & 0 & 1 \\ 0 & 7 & 1 & \frac{14}{3} \\ 0 & 0 & -\frac{5}{7} & 2 \\ 0 & 0 & -\frac{34}{7} & -\frac{25}{3} \end{bmatrix},$$

and finally $R_4 \to R_4 - \frac{34}{5}R_3$ gives an upper triangular matrix with diagonal entries $3, 7, -\frac{5}{7}, -\frac{329}{15}$. Its determinant is the product

$$3 \cdot 7 \cdot \left(-\frac{5}{7}\right) \cdot \left(-\frac{329}{15}\right) = 329.$$

Both methods agree: $\det = 329$.
