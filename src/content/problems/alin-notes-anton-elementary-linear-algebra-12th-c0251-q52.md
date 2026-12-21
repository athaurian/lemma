---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 52
question_label: "4.5 Exercise 21"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q52.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by $A$, and let $\{e_1, e_2, e_3\}$ be the standard basis for $\mathbb{R}^3$. Determine whether the set $\{T_A(e_1), T_A(e_2), T_A(e_3)\}$ is linearly independent in $\mathbb{R}^2$.

a. $A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & -3 \\ -1 & 2 & 0 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 1 & 2 \\ 0 & 1 & 1 \\ -1 & 2 & 1 \end{bmatrix}$

## Hint

$T_A(e_i)$ is the $i$-th column of $A$, so the question is whether the columns of $A$ are linearly independent.

## Solution

Since $T_A(e_i)$ is the $i$-th column of $A$, the set is linearly independent exactly when $\det(A) \neq 0$.

**a.**
$$\det(A) = 1(0 + 6) - 1(0 - 3) + 1(0 + 1) = 6 + 3 + 1 = 10 \neq 0,$$
so the set is linearly independent.

**b.**
$$\det(A) = 1(1 - 2) - 1(0 + 1) + 2(0 + 1) = -1 - 1 + 2 = 0,$$
so the set is linearly dependent.
