---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q009"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 9
question_label: "11.6 Exercise 9"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q009.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 9-12, find the symmetric equations of the line of intersection of the given pair of planes.

$4x+3y-7z = 1$, $10x+6y-5z = 10$

## Hint

The direction of the intersection line is the cross product of the two normal vectors. Then find one point satisfying both plane equations.

## Solution

The normals are $\mathbf{n}_1 = (4,3,-7)$ and $\mathbf{n}_2 = (10,6,-5)$, so a direction for the line is

$$\mathbf{d} = \mathbf{n}_1 \times \mathbf{n}_2 = (27,-50,-6).$$

A point on both planes: set $z=0$. Subtracting twice the first equation from the second gives $2x = 8$, so $x=4$, and then $16+3y=1$ gives $y=-5$. Thus

$$\frac{x-4}{27} = \frac{y+5}{-50} = \frac{z}{-6}.$$
