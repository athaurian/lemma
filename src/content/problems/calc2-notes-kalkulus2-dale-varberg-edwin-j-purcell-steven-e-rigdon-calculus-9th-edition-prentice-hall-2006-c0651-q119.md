---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q119"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 119
question_label: "12.8 Exercise 19"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q119.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

19. A rectangular metal tank with open top is to hold 256 cubic feet of liquid. What are the dimensions of the tank that require the least material to build?

## Hint

Minimize $S=xy+2xh+2yh$ subject to $xyh=256$. The Lagrange equations show that the base is a square.

## Solution

Let the base be $x$ by $y$ and the height $h$. The material is the area of five faces,
$$S=xy+2xh+2yh,\qquad xyh=256.$$
From $\nabla S=\lambda\nabla g$ with $g=xyh$:
$$y+2h=\lambda yh,\qquad x+2h=\lambda xh,\qquad 2x+2y=\lambda xy.$$
The first two equations give $x(y+2h)=y(x+2h)$, so $x=y=s$. Then $s^{2}h=256$, and the equations $s+2h=\lambda sh$ and $4s=\lambda s^{2}$ give $\lambda=\frac{4}{s}$ and
$$s+2h=\frac{4}{s}\cdot sh=4h,$$
so $s=2h$. Then $4h^{3}=256$, which gives $h=4$ and $s=8$.

The tank is **$8$ ft by $8$ ft by $4$ ft**, with the least material $S=64+2\cdot 32+2\cdot 32=192$ square feet.
