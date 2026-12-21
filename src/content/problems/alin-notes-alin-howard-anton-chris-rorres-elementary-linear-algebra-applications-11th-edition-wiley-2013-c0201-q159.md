---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 159
question_label: "7"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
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

In each part, find a basis for the given subspace of $\mathbb{R}^3$, and state its dimension.

(a) The plane $3x - 2y + 5z = 0$.

(b) The plane $x - y = 0$.

(c) The line $x = 2t$, $y = -t$, $z = 4t$.

(d) All vectors of the form $(a, b, c)$, where $b = a + c$.

## Hint

For a plane, solve for one variable in terms of the other two. For a line, read off the direction vector.

## Solution

(a) $x = (2y - 5z)/3$. Taking $y = 1, z = 0$ and $y = 0, z = 1$ gives the basis $\{(2/3, 1, 0), (-5/3, 0, 1)\}$, so the dimension is $2$.

(b) $x = y$. The vectors are $(y, y, z) = y(1, 1, 0) + z(0, 0, 1)$, so a basis is $\{(1, 1, 0), (0, 0, 1)\}$ and the dimension is $2$.

(c) The vectors are $t(2, -1, 4)$, so a basis is $\{(2, -1, 4)\}$ and the dimension is $1$.

(d) $(a, a + c, c) = a(1, 1, 0) + c(0, 1, 1)$, so a basis is $\{(1, 1, 0), (0, 1, 1)\}$ and the dimension is $2$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 7. (a) Basis $\{(2/3, 1, 0), (-5/3, 0, 1)\}$, dimension $2$ (b) Basis $\{(1, 1, 0), (0, 0, 1)\}$, dimension $2$ (c) Basis $\{(2, -1, 4)\}$, dimension $1$ (d) Basis $\{(1, 1, 0), (0, 1, 1)\}$, dimension $2$
