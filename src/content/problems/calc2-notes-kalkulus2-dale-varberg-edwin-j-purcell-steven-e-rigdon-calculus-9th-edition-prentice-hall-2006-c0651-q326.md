---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q326"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 326
question_label: "13.2 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q326.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-24, find the volume under the surface in each figure.

23. $z=1+x^2+y^2$ over the rectangle $0\le x\le 4$, $0\le y\le 2$.

## Hint

Integrate the paraboloid over the rectangle, splitting the integral into its $x$ and $y$ parts.

## Solution

The solid is bounded above by $z=1+x^2+y^2$ and below by $R=[0,4]\times[0,2]$. Its volume is
$$V = \int_0^2\int_0^4 (1+x^2+y^2)\,dx\,dy = \int_0^2 \left(4+\frac{64}{3}+4y^2\right)dy.$$
Then
$$V = \left(4+\frac{64}{3}\right)2+\frac{4\cdot 8}{3} = 8+\frac{128}{3}+\frac{32}{3} = 8+\frac{160}{3} = \frac{184}{3}.$$
