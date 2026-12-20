---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q035"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 35
question_label: "12.5 Exercise 35"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q035.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 656)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] For the monkey saddle
$$z=x^{3}-3xy^{2}$$
on $-5\le x\le 5$, $-5\le y\le 5$, estimate the $xy$-coordinates of the point where a raindrop landing above the point $(5,-0.2)$ will leave the surface.

## Hint

Steepest descent solves $x'=3y^{2}-3x^{2}$, $y'=6xy$ starting from $(5,-0.2)$ inside the square.

## Solution

For the monkey saddle $z=x^{3}-3xy^{2}$,
$$\nabla z=(3x^{2}-3y^{2},\ -6xy),$$
so a raindrop follows
$$\frac{dx}{dt}=3y^{2}-3x^{2},\qquad \frac{dy}{dt}=6xy.$$
Starting at $(5,-0.2)$, the drop moves left and downward: $x$ decreases from $5$ while $y$ becomes more negative, and the downward velocity grows as $|y|$ grows. Numerical integration of this system inside the square $[-5,5]\times[-5,5]$ gives $y=-5$ at $t\approx 0.2$ with $x\approx 3.1$. Hence the raindrop leaves the surface at approximately $(3.1,-5)$.
