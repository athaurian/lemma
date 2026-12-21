---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q131.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, find the general solution to the linear system and confirm that the row vectors of the coefficient matrix are orthogonal to the solution vectors.

17. $\begin{aligned} x_1 + x_2 + x_3 &= 0 \\ 2x_1 + 2x_2 + 2x_3 &= 0 \\ 3x_1 + 3x_2 + 3x_3 &= 0 \end{aligned}$

## Hint

All three equations are multiples of one another.

## Solution

Every equation reduces to $x_1 + x_2 + x_3 = 0$, so $x_1 = -s - t$, $x_2 = s$, $x_3 = t$:

$$\mathbf{x} = s(-1, 1, 0) + t(-1, 0, 1).$$

Each row vector is a multiple of $(1, 1, 1)$, and $(1, 1, 1)\cdot(-1, 1, 0) = (1, 1, 1)\cdot(-1, 0, 1) = 0$.
