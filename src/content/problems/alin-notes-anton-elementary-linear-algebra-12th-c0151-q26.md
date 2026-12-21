---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q26.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 24-29, solve by Cramer's rule, where it applies.

26. $x - 4y + z = 6$, $4x - y + 2z = -1$, and $2x + 2y - 3z = -20$

## Hint

Compute $\det(A)$ first, then the three determinants obtained by replacing one column with the constants.

## Solution

$A = \begin{bmatrix} 1 & -4 & 1 \\ 4 & -1 & 2 \\ 2 & 2 & -3 \end{bmatrix}$ and $b = \begin{bmatrix} 6 \\ -1 \\ -20 \end{bmatrix}$. Expanding,

$$\det(A) = 1(3 - 4) - (-4)(-12 - 4) + 1(8 + 2) = -1 - 64 + 10 = -55 \neq 0.$$

The replaced determinants are $\det(A_1) = 144$, $\det(A_2) = 61$, and $\det(A_3) = -230$. Therefore

$$x = -\frac{144}{55}, \qquad y = -\frac{61}{55}, \qquad z = \frac{230}{55} = \frac{46}{11}.$$
