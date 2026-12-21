---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q133.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, find the general solution to the linear system and confirm that the row vectors of the coefficient matrix are orthogonal to the solution vectors.

19. $\begin{aligned} x_1 + 5x_2 + x_3 + 2x_4 - x_5 &= 0 \\ x_1 - 2x_2 - x_3 + 3x_4 + 2x_5 &= 0 \end{aligned}$

## Hint

Subtract the equations to eliminate $x_1$, then express $x_1$ and $x_4$ in terms of the free variables.

## Solution

Subtracting gives $7x_2 + 2x_3 - x_4 - 3x_5 = 0$, so $x_4 = 7x_2 + 2x_3 - 3x_5$. Then the first equation gives

$$x_1 = -5x_2 - x_3 - 2x_4 + x_5 = -19x_2 - 5x_3 + 7x_5.$$

With $x_2 = s$, $x_3 = t$, $x_5 = u$:

$$\mathbf{x} = s(-19, 1, 0, 7, 0) + t(-5, 0, 1, 2, 0) + u(7, 0, 0, -3, 1).$$

Each row vector of the coefficient matrix has zero dot product with each of these basis vectors (for example $(1, 5, 1, 2, -1)\cdot(-19, 1, 0, 7, 0) = -19 + 5 + 14 = 0$).
