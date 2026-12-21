---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 155
question_label: "3"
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
$$\begin{aligned} 2x_1 + x_2 + 3x_3 &= 0 \\ x_1 + 5x_3 &= 0 \\ x_2 + x_3 &= 0 \end{aligned}$$

## Hint

Express $x_1$ and $x_2$ in terms of $x_3$ and substitute into the first equation.

## Solution

The second equation gives $x_1 = -5x_3$ and the third gives $x_2 = -x_3$. Substituting into the first:
$$2(-5x_3) + (-x_3) + 3x_3 = -8x_3 = 0,$$
so $x_3 = 0$ and hence $x_1 = x_2 = 0$. The only solution is the trivial one, so the solution space is $\{\mathbf{0}\}$. It has the empty basis and dimension $0$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 3. No basis, dimension: $0$
