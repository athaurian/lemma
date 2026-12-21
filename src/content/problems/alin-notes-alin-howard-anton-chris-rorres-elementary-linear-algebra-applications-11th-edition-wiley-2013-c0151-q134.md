---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q134.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, find the general solution to the linear system and confirm that the row vectors of the coefficient matrix are orthogonal to the solution vectors.

20. $\begin{aligned} x_1 + 3x_2 - 4x_3 &= 0 \\ x_1 + 2x_2 + 3x_3 &= 0 \end{aligned}$

## Hint

Subtract the two equations to find a relation between $x_2$ and $x_3$.

## Solution

Subtracting gives $x_2 - 7x_3 = 0$, so $x_2 = 7t$ and $x_1 = -3x_2 + 4x_3 = -17t$, with $x_3 = t$:

$$\mathbf{x} = t(-17, 7, 1).$$

Check: $(1, 3, -4)\cdot(-17, 7, 1) = -17 + 21 - 4 = 0$ and $(1, 2, 3)\cdot(-17, 7, 1) = -17 + 14 + 3 = 0$.
