---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q29.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 24-29, solve by Cramer's rule, where it applies.

29. $3x_1 - x_2 + x_3 = 4$, $-x_1 + 7x_2 - 2x_3 = 1$, and $2x_1 + 6x_2 - x_3 = 5$

## Hint

Compute $\det(A)$ before anything else. If it is zero, Cramer's rule does not apply, but the system may still be solvable.

## Solution

$A = \begin{bmatrix} 3 & -1 & 1 \\ -1 & 7 & -2 \\ 2 & 6 & -1 \end{bmatrix}$ has

$$\det(A) = 3(-7 + 12) - (-1)(1 + 4) + 1(-6 - 14) = 15 + 5 - 20 = 0,$$

so Cramer's rule does not apply. The system is still consistent: the third row of $A$ is the sum of the first two, and $5 = 4 + 1$, so the third equation carries no new information. Row reducing the augmented matrix gives

$$x_1 = \frac{29}{20} - \frac{1}{4}x_3, \qquad x_2 = \frac{7}{20} + \frac{1}{4}x_3, \qquad x_3 \text{ free}.$$

So the system has infinitely many solutions rather than a unique one.
