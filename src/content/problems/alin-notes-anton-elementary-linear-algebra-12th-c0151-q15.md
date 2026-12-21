---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q15.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find the values of $k$ for which the matrix $A$ is invertible.

15. $A = \begin{bmatrix} k - 3 & -2 \\ -2 & k - 2 \end{bmatrix}$

## Hint

A $2 \times 2$ matrix is invertible exactly when $ad - bc \neq 0$.

## Solution

$$\det(A) = (k - 3)(k - 2) - (-2)(-2) = k^2 - 5k + 6 - 4 = k^2 - 5k + 2.$$

The matrix is invertible when $\det(A) \neq 0$. The roots of $k^2 - 5k + 2 = 0$ are $k = \frac{5 \pm \sqrt{17}}{2}$, so $A$ is invertible for all $k \neq \frac{5 \pm \sqrt{17}}{2}$.
