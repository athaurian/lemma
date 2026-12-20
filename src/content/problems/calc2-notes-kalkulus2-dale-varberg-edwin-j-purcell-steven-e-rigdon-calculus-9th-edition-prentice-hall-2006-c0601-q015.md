---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q015"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 15
question_label: "11.6 Exercise 15"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q015.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the parametric equations of the line through $(5,-3,4)$ that intersects the $z$-axis at a right angle.

## Hint

The $z$-axis has direction $(0,0,1)$. If the line meets it at $(0,0,z_0)$, the direction $(5,-3,4-z_0)$ must be perpendicular to $(0,0,1)$.

## Solution

Let the line meet the $z$-axis at $(0,0,z_0)$. Its direction is $(5,-3,4-z_0)$, which must be perpendicular to $(0,0,1)$:

$$(5,-3,4-z_0)\cdot(0,0,1) = 4-z_0 = 0,$$

so $z_0 = 4$ and the direction is $(5,-3,0)$. Hence

$$x = 5+5t, \qquad y = -3-3t, \qquad z = 4.$$
