---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q31.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

31. Use Cramer's rule to solve for the unknown $y$ without solving for the unknowns $x$, $z$, and $w$.

$$4x + y + z + w = 6, \quad 3x + 7y - z + w = 1, \quad 7x + 3y - 5z + 8w = -3, \quad x + y + z + 2w = 3$$

## Hint

Only two determinants are needed: $\det(A)$ and $\det(A_2)$, the determinant with the second column replaced by the constants.

## Solution

$A = \begin{bmatrix} 4 & 1 & 1 & 1 \\ 3 & 7 & -1 & 1 \\ 7 & 3 & -5 & 8 \\ 1 & 1 & 1 & 2 \end{bmatrix}$ and $b = \begin{bmatrix} 6 \\ 1 \\ -3 \\ 3 \end{bmatrix}$. Expanding, $\det(A) = -424 \neq 0$.

Replacing the second column by $b$ gives $A_2 = \begin{bmatrix} 4 & 6 & 1 & 1 \\ 3 & 1 & -1 & 1 \\ 7 & -3 & -5 & 8 \\ 1 & 3 & 1 & 2 \end{bmatrix}$ with $\det(A_2) = 0$. Therefore

$$y = \frac{\det(A_2)}{\det(A)} = \frac{0}{-424} = 0.$$
