---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q050"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 50
question_label: "Chapter 4 Supplementary Exercise 3"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q050.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For what values of $s$ is the solution space of
$$\begin{aligned} x_1 + x_2 + sx_3 &= 0 \\ x_1 + sx_2 + x_3 &= 0 \\ sx_1 + x_2 + x_3 &= 0 \end{aligned}$$
the origin only, a line through the origin, a plane through the origin, or all of $\mathbb{R}^3$?

## Hint

Compute the determinant of the coefficient matrix as a function of $s$ and examine the rank of the matrix at each value where it vanishes.

## Solution

Let $A$ be the coefficient matrix. Expanding the determinant,
$$\det(A) = \begin{vmatrix} 1 & 1 & s \\ 1 & s & 1 \\ s & 1 & 1 \end{vmatrix} = -s^3 + 3s - 2 = -(s - 1)^2(s + 2).$$

- If $s \neq 1$ and $s \neq -2$, then $\det(A) \neq 0$, so the solution space is the origin only.
- If $s = 1$, all three equations reduce to $x_1 + x_2 + x_3 = 0$, and the solution space is the plane $x_1 + x_2 + x_3 = 0$.
- If $s = -2$, the coefficient matrix has rank $2$ and the solution space is the line $x_1 = x_2 = x_3 = t$, that is, $t(1, 1, 1)$.

The solution space is never all of $\mathbb{R}^3$, because the coefficient matrix always has a nonzero entry and hence rank at least $1$.
