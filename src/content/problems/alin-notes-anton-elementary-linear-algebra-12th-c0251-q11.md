---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 11
question_label: "4.4 Exercise 14"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q11.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by $A$, and let $\mathbf{u}_1 = (1, 0, 0)$, $\mathbf{u}_2 = (2, -1, 1)$, and $\mathbf{u}_3 = (0, 1, 1)$. Determine whether the set $\{T_A(\mathbf{u}_1), T_A(\mathbf{u}_2), T_A(\mathbf{u}_3)\}$ is linearly independent in $\mathbb{R}^3$.

a. $A = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 0 & -3 \\ 2 & 2 & 0 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & -3 \\ 2 & 2 & 0 \end{bmatrix}$

## Hint

Compute $A\mathbf{u}_i$ as a combination of the columns of $A$, then test the resulting three vectors for independence.

## Solution

**a.** $A\mathbf{u}_1 = (1, 1, 2)$, $A\mathbf{u}_2 = 2(1, 1, 2) - (1, 0, 2) + (2, -3, 0) = (3, -1, 2)$, and $A\mathbf{u}_3 = (1, 0, 2) + (2, -3, 0) = (3, -3, 2)$. The determinant
$$\det\begin{bmatrix} 1 & 3 & 3 \\ 1 & -1 & -3 \\ 2 & 2 & 2 \end{bmatrix} = -8 \neq 0,$$
so the set is linearly independent.

**b.** Here $A\mathbf{u}_1 = (1, 1, 2)$, and
$$A\mathbf{u}_2 = 2(1, 1, 2) - (1, 1, 2) + (1, -3, 0) = (2, -2, 2) = A\mathbf{u}_3.$$
Since two of the vectors coincide, the set is linearly dependent.
