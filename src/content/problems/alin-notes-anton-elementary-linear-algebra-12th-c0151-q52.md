---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q52.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

9. Evaluate the determinants in Exercises 3-6 by using the arrow technique (see Example 7 in Section 2.1).

## Hint

For a $3 \times 3$ matrix, repeat the first two columns to the right and subtract the sum of the upward diagonal products from the sum of the downward diagonal products.

## Solution

Exercise 3, $A = \begin{bmatrix} -1 & 5 & 2 \\ 0 & 2 & -1 \\ -3 & 1 & 1 \end{bmatrix}$. Downward products: $(-1)(2)(1) + (5)(-1)(-3) + (2)(0)(1) = -2 + 15 + 0 = 13$. Upward products: $(2)(2)(-3) + (-1)(-1)(1) + (5)(0)(1) = -12 + 1 + 0 = -11$. So $\det = 13 - (-11) = 24$.

Exercise 4, $A = \begin{bmatrix} -1 & -2 & -3 \\ -4 & -5 & -6 \\ -7 & -8 & -9 \end{bmatrix}$. Downward: $(-1)(-5)(-9) + (-2)(-6)(-7) + (-3)(-4)(-8) = -45 - 84 - 96 = -225$. Upward: $(-3)(-5)(-7) + (-2)(-4)(-9) + (-1)(-6)(-8) = -105 - 72 - 48 = -225$. So $\det = 0$.

Exercise 5, $A = \begin{bmatrix} 3 & 0 & -1 \\ 1 & 1 & 1 \\ 0 & 4 & 2 \end{bmatrix}$. Downward: $(3)(1)(2) + (0)(1)(0) + (-1)(1)(4) = 6 + 0 - 4 = 2$. Upward: $(-1)(1)(0) + (0)(1)(2) + (3)(1)(4) = 0 + 0 + 12 = 12$. So $\det = -10$.

Exercise 6, $A = \begin{bmatrix} -5 & 1 & 4 \\ 3 & 0 & 2 \\ 1 & -2 & 2 \end{bmatrix}$. Downward: $(-5)(0)(2) + (1)(2)(1) + (4)(3)(-2) = 0 + 2 - 24 = -22$. Upward: $(4)(0)(1) + (-5)(2)(-2) + (1)(3)(2) = 0 + 20 + 6 = 26$. So $\det = -48$.
