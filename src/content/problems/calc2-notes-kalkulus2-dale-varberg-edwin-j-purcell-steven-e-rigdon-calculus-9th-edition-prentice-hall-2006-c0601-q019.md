---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q019"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 19
question_label: "11.6 Exercise 19"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q019.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the equation of the plane containing the line $x = 1+2t$, $y = -1+3t$, $z = 4+t$ and the point $(1,-1,5)$.

## Hint

Take the line's direction and the vector from a point of the line to the given point. Their cross product is the normal.

## Solution

The line passes through $(1,-1,4)$ with direction $\mathbf{d} = (2,3,1)$. The vector from $(1,-1,4)$ to $(1,-1,5)$ is $(0,0,1)$, so

$$\mathbf{n} = (2,3,1) \times (0,0,1) = (3,-2,0).$$

Through $(1,-1,4)$:

$$3(x-1) - 2(y+1) = 0, \qquad \text{so} \qquad 3x-2y = 5.$$
