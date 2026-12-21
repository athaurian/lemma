---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q049"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 49
question_label: "Chapter 4 Supplementary Exercise 2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q049.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, the solution space of the system is a subspace of $\mathbb{R}^3$ and so must be a line through the origin, a plane through the origin, all of $\mathbb{R}^3$, or the origin only. For each system, determine which is the case. If the subspace is a plane, find an equation for it, and if it is a line, find parametric equations.

a. $0x + 0y + 0z = 0$

b.
$$\begin{aligned} 2x - 3y + z &= 0 \\ 6x - 9y + 3z &= 0 \\ -4x + 6y - 2z &= 0 \end{aligned}$$

c.
$$\begin{aligned} x - 2y + 7z &= 0 \\ -4x + 8y + 5z &= 0 \\ 2x - 4y + 3z &= 0 \end{aligned}$$

d.
$$\begin{aligned} x + 4y + 8z &= 0 \\ 2x + 5y + 6z &= 0 \\ 3x + y - 4z &= 0 \end{aligned}$$

## Hint

The solution space is the null space of the coefficient matrix. Its dimension is $3 - \operatorname{rank}(A)$, so reduce each coefficient matrix.

## Solution

**a.** Every vector in $\mathbb{R}^3$ satisfies $0 = 0$, so the solution space is all of $\mathbb{R}^3$.

**b.** The second and third equations are $3$ times and $-2$ times the first, so the solution space is the plane
$$2x - 3y + z = 0.$$

**c.** Replacing the second equation by (second) $+ 4$(first) gives $33z = 0$, so $z = 0$ and then $x = 2y$. The coefficient matrix has rank $2$, and the solution space is the line
$$x = 2t, \qquad y = t, \qquad z = 0.$$

**d.** From the first equation $x = -4y - 8z$. Substituting in the second gives $-3y - 10z = 0$, and substituting in the third gives $-11y - 28z = 0$. These force $z = 0$, then $y = 0$ and $x = 0$. The coefficient matrix has rank $3$, so the solution space is the origin only.
