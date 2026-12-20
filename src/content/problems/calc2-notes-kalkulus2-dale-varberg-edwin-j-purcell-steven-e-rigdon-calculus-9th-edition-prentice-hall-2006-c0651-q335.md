---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q335"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 335
question_label: "13.2 Exercise 32"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q335.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-32, find the volume of the given solid. First, sketch the solid; then estimate its volume; finally, determine its exact volume.

32. Solid in the first octant enclosed by $z=4-x^2$ and $y=2$

## Hint

In the first octant the base is $0\le x\le 2$ (where $4-x^2\ge 0$) and $0\le y\le 2$, with height $z=4-x^2$.

## Solution

The solid sits above the rectangle $0\le x\le 2$, $0\le y\le 2$ in the $xy$-plane (the first octant part where $4-x^2\ge 0$), bounded above by the parabolic cylinder $z=4-x^2$ and laterally by $x=0$, $y=0$, and $y=2$.

Estimate: the average of $4-x^2$ on $[0,2]$ is $\frac{1}{2}\int_0^2 (4-x^2)\,dx = \frac{8}{3}$, and the base has area $4$, so the volume is about $\frac{32}{3}\approx 10.67$.

Exact:
$$\int_0^2\int_0^2 (4-x^2)\,dy\,dx = 2\int_0^2 (4-x^2)\,dx = 2\left(8-\frac{8}{3}\right) = \frac{32}{3}.$$
