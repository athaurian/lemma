---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q160"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 8
question_label: "13.8 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q160.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, use cylindrical coordinates to find the indicated quantity.

Volume of the solid bounded above by the sphere $x^2 + y^2 + z^2 = 9$, below by the plane $z = 0$, and laterally by the cylinder $x^2 + y^2 = 4$

## Hint

The sphere is $z = \sqrt{9 - r^2}$, the cylinder is $r = 2$, and the floor is $z = 0$.

## Solution

In cylindrical coordinates, $z$ runs from $0$ to $\sqrt{9 - r^2}$ and $r$ from $0$ to $2$ (the cylinder):

$$V = \int_0^{2\pi}\int_0^2\int_0^{\sqrt{9-r^2}} r\,dz\,dr\,d\theta = 2\pi\int_0^2 r\sqrt{9-r^2}\,dr.$$

With $u = 9 - r^2$, $du = -2r\,dr$,

$$V = 2\pi\left[-\frac{(9-r^2)^{3/2}}{3}\right]_0^2 = 2\pi\cdot\frac{27 - 5\sqrt{5}}{3} = \boxed{\frac{2\pi(27 - 5\sqrt{5})}{3}}.$$
