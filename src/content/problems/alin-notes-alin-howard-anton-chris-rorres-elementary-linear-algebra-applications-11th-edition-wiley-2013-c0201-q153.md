---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 153
question_label: "1"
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
$$\begin{aligned} x_1 + x_2 - x_3 &= 0 \\ -2x_1 - x_2 + 2x_3 &= 0 \\ -x_1 + \phantom{x_2} + x_3 &= 0 \end{aligned}$$

## Hint

Solve the system and write the general solution as a linear combination of parameter vectors.

## Solution

From the third equation $x_3 = x_1$. Substituting into the first gives $x_1 + x_2 - x_1 = x_2 = 0$, and the second equation is then satisfied automatically. So the solution is $(x_1, x_2, x_3) = (t, 0, t) = t(1, 0, 1)$.

A basis is $\{(1, 0, 1)\}$ and the dimension is $1$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 1. Basis: $\{(1, 0, 1)\}$, dimension: $1$
