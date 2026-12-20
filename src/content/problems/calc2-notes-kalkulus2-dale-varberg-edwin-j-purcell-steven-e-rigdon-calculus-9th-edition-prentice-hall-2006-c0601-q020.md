---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q020"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 20
question_label: "11.6 Exercise 20"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q020.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the equation of the plane containing the line $x = 3t$, $y = 1+t$, $z = 2t$ and parallel to the intersection of the planes $2x-y+z = 0$ and $y+z+1 = 0$.

## Hint

The plane contains the line's direction and a direction of the intersection line, which is the cross product of the two normals.

## Solution

The line has direction $\mathbf{d}_1 = (3,1,2)$ and passes through $(0,1,0)$. The intersection of the two given planes has direction

$$\mathbf{d}_2 = (2,-1,1) \times (0,1,1) = (-2,-2,2),$$

or simply $(1,1,-1)$. The required plane is parallel to both, so

$$\mathbf{n} = \mathbf{d}_1 \times \mathbf{d}_2 = (3,1,2) \times (1,1,-1) = (-3,5,2).$$

Through $(0,1,0)$:

$$-3x + 5(y-1) + 2z = 0, \qquad \text{so} \qquad 3x-5y-2z = -5.$$
