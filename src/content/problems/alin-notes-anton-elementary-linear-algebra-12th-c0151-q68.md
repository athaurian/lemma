---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q68.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

25. Use Cramer's rule to solve for $x'$ and $y'$ in terms of $x$ and $y$.

$$x = \frac{3}{5}x' - \frac{4}{5}y', \qquad y = \frac{4}{5}x' + \frac{3}{5}y'$$

## Hint

Treat $x'$ and $y'$ as the unknowns. The coefficient matrix is $\begin{bmatrix} 3/5 & -4/5 \\ 4/5 & 3/5 \end{bmatrix}$.

## Solution

The coefficient matrix has determinant $\frac{9}{25} + \frac{16}{25} = 1$, so Cramer's rule applies directly.

$$x' = \frac{\begin{vmatrix} x & -4/5 \\ y & 3/5 \end{vmatrix}}{1} = \frac{3}{5}x + \frac{4}{5}y, \qquad y' = \frac{\begin{vmatrix} 3/5 & x \\ 4/5 & y \end{vmatrix}}{1} = -\frac{4}{5}x + \frac{3}{5}y.$$

The transformation is a rotation, so its inverse is its transpose.
