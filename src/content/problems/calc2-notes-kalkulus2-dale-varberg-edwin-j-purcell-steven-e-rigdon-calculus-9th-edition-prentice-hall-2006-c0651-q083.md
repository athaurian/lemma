---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q083"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 83
question_label: "12.7 Exercise 13"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q083.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

13. Find all points on the surface
$$z=x^{2}-2xy-y^{2}-8x+4y$$
where the tangent plane is horizontal.

## Hint

A horizontal tangent plane means $z_{x}=0$ and $z_{y}=0$. Solve the two linear equations.

## Solution

For a surface $z=f(x,y)$, the tangent plane is horizontal exactly when
$$z_{x}=2x-2y-8=0,\qquad z_{y}=-2x-2y+4=0.$$
The first equation gives $x-y=4$ and the second gives $x+y=2$. Adding them, $2x=6$, so $x=3$ and $y=-1$. Then
$$z=9-2(3)(-1)-1-24+4(-1)=9+6-1-24-4=-14.$$
So the only such point is $(3,-1,-14)$.