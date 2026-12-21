---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q25.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 24-29, solve by Cramer's rule, where it applies.

25. $4x + 5y = 2$, $11x + y + 2z = 3$, and $x + 5y + 2z = 1$

## Hint

The coefficient matrix is $3 \times 3$, so Cramer's rule needs four determinants: $\det(A)$ and one for each replaced column.

## Solution

$A = \begin{bmatrix} 4 & 5 & 0 \\ 11 & 1 & 2 \\ 1 & 5 & 2 \end{bmatrix}$ and $b = \begin{bmatrix} 2 \\ 3 \\ 1 \end{bmatrix}$. Expanding,

$$\det(A) = 4(2 - 10) - 5(22 - 2) + 0 = -32 - 100 = -132 \neq 0.$$

Replacing the columns of $A$ by $b$ one at a time gives $\det(A_1) = -36$, $\det(A_2) = -24$, and $\det(A_3) = 12$. Hence

$$x = \frac{-36}{-132} = \frac{3}{11}, \qquad y = \frac{-24}{-132} = \frac{2}{11}, \qquad z = \frac{12}{-132} = -\frac{1}{11}.$$
