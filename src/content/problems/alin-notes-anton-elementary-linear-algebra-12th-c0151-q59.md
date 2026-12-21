---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q59.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

16. Solve for $x$.

$$\begin{vmatrix} x & -1 \\ 3 & 1 - x \end{vmatrix} = \begin{vmatrix} 1 & 0 & -3 \\ 2 & x & -6 \\ 1 & 3 & x - 5 \end{vmatrix}$$

## Hint

Evaluate each determinant as a polynomial in $x$, then move everything to one side.

## Solution

The left side is $x(1 - x) - (-1)(3) = -x^2 + x + 3$.

For the right side, expand along the first row:

$$\begin{vmatrix} 1 & 0 & -3 \\ 2 & x & -6 \\ 1 & 3 & x - 5 \end{vmatrix} = 1(x(x - 5) + 18) - 0 + (-3)(6 - x) = x^2 - 5x + 18 - 18 + 3x = x^2 - 2x.$$

Setting the two sides equal gives $-x^2 + x + 3 = x^2 - 2x$, that is, $2x^2 - 3x - 3 = 0$. By the quadratic formula,

$$x = \frac{3 \pm \sqrt{9 + 24}}{4} = \frac{3 \pm \sqrt{33}}{4}.$$
