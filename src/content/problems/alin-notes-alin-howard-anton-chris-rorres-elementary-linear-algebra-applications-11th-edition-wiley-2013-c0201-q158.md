---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 158
question_label: "6"
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q158.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-6, find a basis for the solution space of the homogeneous linear system, and find the dimension of that space.
$$\begin{aligned} x + y + z &= 0 \\ 3x + 2y - 2z &= 0 \\ 4x + 3y - z &= 0 \\ 6x + 5y + z &= 0 \end{aligned}$$

## Hint

Notice that the third equation is the sum of the first two. Then solve the remaining equations.

## Solution

The third equation is the sum of the first two, so it adds no information. From $z = -x - y$ and $3x + 2y - 2z = 0$ we get $3x + 2y + 2x + 2y = 0$, so $y = -5x/4$ and $z = x/4$. With $x = 4t$,
$$(x, y, z) = t(4, -5, 1).$$
The fourth equation is satisfied: $6(4) + 5(-5) + 1 = 0$. A basis is $\{(4, -5, 1)\}$ and the dimension is $1$.
