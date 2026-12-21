---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q04.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4, verify that $\det(kA) = k^n \det(A)$.

4. $A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 3 \\ 0 & 1 & -2 \end{bmatrix}$; $k = 3$

## Hint

Expand along the first column, then use the fact that $kA$ scales each of the three rows of $A$.

## Solution

Expanding along the first column,

$$\det(A) = 1\begin{vmatrix} 2 & 3 \\ 1 & -2 \end{vmatrix} = 2(-2) - 3(1) = -7.$$

Since $A$ is $3 \times 3$, $k^3 = 27$, so

$$\det(kA) = 27(-7) = -189.$$

Checking directly, $kA = \begin{bmatrix} 3 & 3 & 3 \\ 0 & 6 & 9 \\ 0 & 3 & -6 \end{bmatrix}$ and expanding along its first column gives $3(6(-6) - 9(3)) = 3(-63) = -189$. The identity holds.
