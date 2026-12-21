---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q32.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
---

## Problem

For what values of $s$ is the solution space of

$$\begin{aligned} x_1 + x_2 + sx_3 &= 0 \\ x_1 + sx_2 + x_3 &= 0 \\ sx_1 + x_2 + x_3 &= 0 \end{aligned}$$

the origin only, a line through the origin, a plane through the origin, or all of $\mathbb{R}^3$?

## Hint

Compute the determinant of the coefficient matrix as a function of $s$, then examine the exceptional values by reducing the matrix.

## Solution

The coefficient matrix is

$$A_s = \begin{bmatrix} 1 & 1 & s \\ 1 & s & 1 \\ s & 1 & 1 \end{bmatrix},$$

with determinant

$$\det A_s = 1(s - 1) - 1(1 - s) + s(1 - s^2) = (s - 1)(2 - s - s^2) = -(s - 1)^2(s + 2).$$

The solution space is the null space of $A_s$, of dimension $3 - \operatorname{rank} A_s$.

If $s \ne 1$ and $s \ne -2$, then $\det A_s \ne 0$, so $A_s$ has rank $3$ and the solution space is the origin only.

If $s = 1$, every row is $(1, 1, 1)$, so the rank is $1$ and the solution space has dimension $2$, a plane through the origin given by

$$x_1 + x_2 + x_3 = 0.$$

If $s = -2$, the rows are $(1, 1, -2)$, $(1, -2, 1)$, $(-2, 1, 1)$, which sum to zero, so the rank is $2$ and the solution space has dimension $1$, a line through the origin. It is

$$x_1 = t, \qquad x_2 = t, \qquad x_3 = t,$$

since $(1,1,1)$ is orthogonal to each row.

The solution space is never all of $\mathbb{R}^3$, because $A_s$ is never the zero matrix, so its rank is at least $1$.
