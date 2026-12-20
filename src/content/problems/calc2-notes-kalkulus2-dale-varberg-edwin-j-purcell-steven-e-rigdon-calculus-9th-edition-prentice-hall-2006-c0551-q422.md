---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q422"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 9
question_label: "11.4 Exercise 9"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q422.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

9. Find the area of the triangle with $(3, 2, 1)$, $(2, 4, 6)$, and $(-1, 2, 5)$ as vertices.

## Hint

The area is half the norm of the cross product of two edge vectors.

## Solution

$$\mathbf{u} = \langle -1, 2, 5\rangle, \qquad \mathbf{v} = \langle -4, 0, 4\rangle,$$

$$\mathbf{u}\times\mathbf{v} = \langle 8, -16, 8\rangle, \qquad \|\mathbf{u}\times\mathbf{v}\| = \sqrt{64 + 256 + 64} = 8\sqrt6.$$

The area is $\frac12\cdot 8\sqrt6 = 4\sqrt6$.
