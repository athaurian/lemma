---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q54.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25–26, determine the values of $a$ for which the system has no solutions, exactly one solution, or infinitely many solutions.

$$\begin{aligned} x + 2y + z &= 2 \\ 2x - 2y + 3z &= 1 \\ x + 2y - (a^2 - 3)z &= a \end{aligned}$$

## Hint

The coefficient determinant factors as a constant times $a^2 - 2$. At $a = \pm\sqrt{2}$ reduce the augmented matrix to see whether the system is consistent.

## Solution

The coefficient determinant is
$$\begin{vmatrix} 1 & 2 & 1 \\ 2 & -2 & 3 \\ 1 & 2 & -(a^2 - 3) \end{vmatrix} = 6(a^2 - 2).$$

- For $a \neq \pm\sqrt{2}$ the determinant is nonzero, so the system has exactly one solution.
- For $a = \sqrt{2}$ and for $a = -\sqrt{2}$ the augmented matrix reduces to a form whose last row is $0 = 1$, so the system has no solutions in both cases.

So: no solutions for $a = \pm\sqrt{2}$, exactly one solution for $a \neq \pm\sqrt{2}$, never infinitely many.
