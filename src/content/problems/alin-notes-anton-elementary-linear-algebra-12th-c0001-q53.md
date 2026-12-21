---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q53.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25–26, determine the values of $a$ for which the system has no solutions, exactly one solution, or infinitely many solutions.

$$\begin{aligned} x + 2y - 3z &= 4 \\ 3x - y + 5z &= 2 \\ 4x + y + (a^2 - 14)z &= a + 2 \end{aligned}$$

## Hint

Compute the determinant of the coefficient matrix. It vanishes only for two values of $a$, and at each of those you must compare the ranks of the coefficient and augmented matrices.

## Solution

The coefficient determinant is
$$\begin{vmatrix} 1 & 2 & -3 \\ 3 & -1 & 5 \\ 4 & 1 & a^2 - 14 \end{vmatrix} = -7(a - 4)(a + 4).$$

- For $a \neq 4$ and $a \neq -4$ the determinant is nonzero, so the system has exactly one solution.
- For $a = 4$ the augmented matrix reduces to rank 2 with no contradictory row, so the system has infinitely many solutions: $x + z = \frac{8}{7}$, $y - 2z = \frac{10}{7}$.
- For $a = -4$ the last row becomes $0 = 1$, so the system has no solutions.

So: no solutions for $a = -4$, exactly one solution for $a \neq \pm 4$, infinitely many for $a = 4$.
