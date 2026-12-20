---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q123"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 123
question_label: "12.8 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q123.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

23. Find the point on the paraboloid $z=x^{2}+y^{2}$ that is closest to $(1,2,0)$. What is the minimum distance?

## Hint

Minimize $d^{2}=(x-1)^{2}+(y-2)^{2}+(x^{2}+y^{2})^{2}$ with no constraint. The stationarity equations form a polynomial system that is solved numerically.

## Solution

The squared distance from $(x,y,z)$ on $z=x^{2}+y^{2}$ to $(1,2,0)$ is
$$f(x,y)=(x-1)^{2}+(y-2)^{2}+(x^{2}+y^{2})^{2}.$$
The stationarity conditions are
$$2(x-1)+4x(x^{2}+y^{2})=0,\qquad 2(y-2)+4y(x^{2}+y^{2})=0.$$
Because $f\to\infty$ as $x^{2}+y^{2}\to\infty$, the global minimum is at the solution in the first quadrant. Solving the system numerically gives
$$x\approx 0.39300,\qquad y\approx 0.78601,\qquad z=x^{2}+y^{2}\approx 0.77226.$$
The minimum squared distance is $f\approx 2.43861$, so the minimum distance is
$$d\approx 1.56160.$$
The exact numbers are roots of a quartic and have no simple closed form, which is why the problem carries the CAS marker.
