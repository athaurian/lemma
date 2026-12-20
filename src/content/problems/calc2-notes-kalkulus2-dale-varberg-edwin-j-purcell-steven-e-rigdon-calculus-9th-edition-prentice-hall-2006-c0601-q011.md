---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q011"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 11
question_label: "11.6 Exercise 11"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q011.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 9-12, find the symmetric equations of the line of intersection of the given pair of planes.

$x+4y-2z = 13$, $2x-y-2z = 5$

## Hint

Cross the normals, then pick a convenient value such as $y=1$ to solve for a point.

## Solution

The normals are $(1,4,-2)$ and $(2,-1,-2)$, so

$$\mathbf{d} = (1,4,-2) \times (2,-1,-2) = (-10,-2,-9),$$

which we may replace by $(10,2,9)$. Subtracting the plane equations gives $-x+5y=8$. Taking $y=1$ gives $x=-3$ and then $-3+4-2z=13$, so $z=-6$. Thus

$$\frac{x+3}{10} = \frac{y-1}{2} = \frac{z+6}{9}.$$
