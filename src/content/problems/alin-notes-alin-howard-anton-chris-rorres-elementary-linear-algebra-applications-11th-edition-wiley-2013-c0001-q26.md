---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 24 / book p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that you want to find values for $a$, $b$, and $c$ such that the parabola $y = ax^2 + bx + c$ passes through the points $(1, 1)$, $(2, 4)$, and $(-1, 1)$. Find (but do not solve) a system of linear equations whose solutions provide values for $a$, $b$, and $c$. How many solutions would you expect this system of equations to have, and why?

## Hint

Substitute each point into $y = ax^2 + bx + c$; then compare the three equations' coefficient matrix with a Vandermonde matrix built from three distinct $x$-values.

## Solution

Substituting the points gives
$$\begin{aligned} a + b + c &= 1 \\ 4a + 2b + c &= 4 \\ a - b + c &= 1 \end{aligned}$$

I expect exactly one solution. The coefficient matrix $\begin{bmatrix} 1 & 1 & 1 \\ 4 & 2 & 1 \\ 1 & -1 & 1 \end{bmatrix}$ has determinant $-6 \neq 0$ (the $x$-values $1, 2, -1$ are distinct, so this is an invertible Vandermonde-type matrix). Three points with distinct $x$-coordinates determine a unique parabola, and the system is consistent because the points were chosen from an actual parabola.