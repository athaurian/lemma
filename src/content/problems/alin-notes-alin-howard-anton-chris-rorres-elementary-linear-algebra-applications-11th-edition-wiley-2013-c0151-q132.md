---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q132.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, find the general solution to the linear system and confirm that the row vectors of the coefficient matrix are orthogonal to the solution vectors.

18. $\begin{aligned} x_1 + 3x_2 - 4x_3 &= 0 \\ 2x_1 + 6x_2 - 8x_3 &= 0 \end{aligned}$

## Hint

The second equation is twice the first.

## Solution

Both equations reduce to $x_1 + 3x_2 - 4x_3 = 0$, so $x_1 = -3s + 4t$, $x_2 = s$, $x_3 = t$:

$$\mathbf{x} = s(-3, 1, 0) + t(4, 0, 1).$$

The row vector $(1, 3, -4)$ satisfies $(1, 3, -4)\cdot(-3, 1, 0) = 0$ and $(1, 3, -4)\cdot(4, 0, 1) = 0$.
