---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q27"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 27
question_label: "13.4 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume of the solid in the first octant under the paraboloid $z=x^2+y^2$ and inside the cylinder $x^2+y^2=9$ by using polar coordinates.

## Hint

In polar coordinates $z=r^2$ and the cylinder is $r=3$, with $0\le\theta\le\pi/2$.

## Solution

The solid occupies $0\le r\le 3$, $0\le\theta\le\pi/2$, $0\le z\le r^2$. $$V = \int_0^{\pi/2}\int_0^3 r^2\cdot r\,dr\,d\theta = \frac{\pi}{2}\cdot\left[\frac{r^4}{4}\right]_0^3 = \boxed{\frac{81\pi}{8}}$$
