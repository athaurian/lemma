---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q010"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 10
question_label: "11.6 Exercise 10"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q010.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 9-12, find the symmetric equations of the line of intersection of the given pair of planes.

$x+y-z = 2$, $3x-2y+z = 3$

## Hint

Cross the normals for the direction, then solve the pair of plane equations for one point.

## Solution

With $\mathbf{n}_1=(1,1,-1)$ and $\mathbf{n}_2=(3,-2,1)$,

$$\mathbf{d} = \mathbf{n}_1 \times \mathbf{n}_2 = (-1,-4,-5),$$

which we may replace by $(1,4,5)$. Setting $x=1$ gives $y=-1$, $z=-2$, so $(1,-1,-2)$ lies on both planes. Hence

$$\frac{x-1}{1} = \frac{y+1}{4} = \frac{z+2}{5}.$$
