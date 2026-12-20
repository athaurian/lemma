---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q012"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 12
question_label: "11.6 Exercise 12"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q012.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 9-12, find the symmetric equations of the line of intersection of the given pair of planes.

$x-3y+z = -1$, $6x-5y+4z = 9$

## Hint

Cross the normals for the direction. Then set $y=1$ to solve the two plane equations for $x$ and $z$.

## Solution

The normals are $(1,-3,1)$ and $(6,-5,4)$, hence

$$\mathbf{d} = (1,-3,1) \times (6,-5,4) = (-7,2,13),$$

which we may replace by $(7,-2,-13)$. Substituting $z=-1-x+3y$ into the second plane gives $2x+7y=13$. With $y=1$, $x=3$ and $z=-1$. Therefore

$$\frac{x-3}{7} = \frac{y-1}{-2} = \frac{z+1}{-13}.$$
