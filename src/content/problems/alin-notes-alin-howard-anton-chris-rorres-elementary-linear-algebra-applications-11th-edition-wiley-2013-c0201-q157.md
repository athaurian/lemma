---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 157
question_label: "5"
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 1-6, find a basis for the solution space of the homogeneous linear system, and find the dimension of that space.
$$\begin{aligned} x_1 - 3x_2 + x_3 &= 0 \\ 2x_1 - 6x_2 + 2x_3 &= 0 \\ 3x_1 - 9x_2 + 3x_3 &= 0 \end{aligned}$$

## Hint

All three equations are multiples of one another.

## Solution

The second and third equations are multiples of the first, so the system reduces to $x_1 - 3x_2 + x_3 = 0$, that is, $x_1 = 3x_2 - x_3$. With $x_2 = s$ and $x_3 = t$,
$$(x_1, x_2, x_3) = s(3, 1, 0) + t(-1, 0, 1).$$
A basis is $\{(3, 1, 0), (-1, 0, 1)\}$ and the dimension is $2$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 5. Basis: $\{(3, 1, 0), (-1, 0, 1)\}$, dimension: $2$
