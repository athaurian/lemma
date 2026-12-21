---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 10
question_label: "4.4 Exercise 13"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q10.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $T_A: \mathbb{R}^2 \to \mathbb{R}^2$ be multiplication by $A$, and let $\mathbf{u}_1 = (1, 2)$ and $\mathbf{u}_2 = (-1, 1)$. Determine whether the set $\{T_A(\mathbf{u}_1), T_A(\mathbf{u}_2)\}$ is linearly independent in $\mathbb{R}^2$.

a. $A = \begin{bmatrix} 1 & -1 \\ 0 & 2 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & -1 \\ -2 & 2 \end{bmatrix}$

## Hint

Compute $A\mathbf{u}_1$ and $A\mathbf{u}_2$, then test whether one is a scalar multiple of the other.

## Solution

**a.** $A\mathbf{u}_1 = (1 - 2, 0 + 4) = (-1, 4)$ and $A\mathbf{u}_2 = (-1 - 1, 2 + 2) = (-2, 2)$. The determinant of the matrix with these columns is $(-1)(2) - (-2)(4) = 6 \neq 0$, so the set is linearly independent.

**b.** $A\mathbf{u}_1 = (1 - 2, -2 + 4) = (-1, 2)$ and $A\mathbf{u}_2 = (-1 - 1, 2 + 2) = (-2, 4) = 2A\mathbf{u}_1$. The set is linearly dependent.
