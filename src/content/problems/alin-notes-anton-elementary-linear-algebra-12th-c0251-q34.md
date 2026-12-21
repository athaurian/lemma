---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 34
question_label: "4.5 Exercise 3"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q34.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the following polynomials form a basis for $P_2$.
$$x^2 + 1, \quad x^2 - 1, \quad 2x - 1$$

## Hint

Use the coefficient vectors relative to $1, x, x^2$ and check that the resulting $3 \times 3$ matrix is invertible.

## Solution

The coefficient vectors relative to $1, x, x^2$ are $(1, 0, 1)$, $(-1, 0, 1)$, and $(-1, 2, 0)$. The matrix with these as columns,
$$A = \begin{bmatrix} 1 & -1 & -1 \\ 0 & 0 & 2 \\ 1 & 1 & 0 \end{bmatrix},$$
has $\det(A) = -4 \neq 0$. Hence for every $(a, b, c)$ the system $A\mathbf{k} = (a, b, c)$ has a unique solution, so the polynomials span $P_2$, and $A\mathbf{k} = \mathbf{0}$ has only the trivial solution, so they are linearly independent. They form a basis for $P_2$.
