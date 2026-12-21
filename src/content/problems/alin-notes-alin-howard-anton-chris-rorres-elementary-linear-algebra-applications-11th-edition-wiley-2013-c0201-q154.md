---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 154
question_label: "2"
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q154.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-6, find a basis for the solution space of the homogeneous linear system, and find the dimension of that space.
$$\begin{aligned} 3x_1 + x_2 + x_3 + x_4 &= 0 \\ 5x_1 - x_2 + x_3 - x_4 &= 0 \end{aligned}$$

## Hint

Add and subtract the two equations to isolate combinations of the unknowns.

## Solution

Adding the equations gives $8x_1 + 2x_3 = 0$, so $x_3 = -4x_1$. Subtracting gives $-2x_1 + 2x_2 + 2x_4 = 0$, so $x_2 = x_1 - x_4$. With $x_1 = s$ and $x_4 = t$,
$$(x_1, x_2, x_3, x_4) = s(1, 1, -4, 0) + t(0, -1, 0, 1).$$
A basis is $\{(1, 1, -4, 0), (0, -1, 0, 1)\}$ and the dimension is $2$.
