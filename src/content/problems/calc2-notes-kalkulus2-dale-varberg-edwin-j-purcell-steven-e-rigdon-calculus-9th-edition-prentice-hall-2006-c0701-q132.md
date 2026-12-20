---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q132"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 28
question_label: "13.7 Exercise 28"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q132.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 21-28, use triple iterated integrals to find the indicated quantities.

Moment of inertia $I_x$ about the $x$-axis of the solid bounded by the cylinder $y^2+z^2=4$ and the planes $x-y=0$, $x=0$, and $z=0$ if the density $\delta(x,y,z)=z$. Hint: You will need to develop your own formula; slice, approximate, integrate.

## Hint

The solid is $0\le x\le y$, $0\le z\le\sqrt{4-y^2}$, $0\le y\le 2$, and $I_x=\iiint(y^2+z^2)\,\delta\,dV$.

## Solution

In the first octant part of the cylinder $y^2+z^2\le 4$ with $z\ge 0$ and $0\le x\le y$: $$I_x = \int_0^2\int_0^{\sqrt{4-y^2}}\int_0^y (y^2+z^2)\,z\,dx\,dz\,dy = \int_0^2 y\left[\frac{y^2(4-y^2)}{2}+\frac{(4-y^2)^2}{4}\right]dy = \boxed{\frac{16}{3}}$$
