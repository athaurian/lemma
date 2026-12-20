---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q76"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 1
question_label: "13.6 Exercise 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q76.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the plane $3x+4y+6z=12$ that is above the rectangle in the $xy$-plane with vertices $(0,0)$, $(2,0)$, $(2,1)$, and $(0,1)$

## Hint

Solve for $z$ and use $A=\iint_S\sqrt{1+z_x^2+z_y^2}\,dA$ over the $2\times 1$ rectangle.

## Solution

Here $z=2-\frac{x}{2}-\frac{2y}{3}$, so $z_x=-\frac{1}{2}$, $z_y=-\frac{2}{3}$ and $$\sqrt{1+z_x^2+z_y^2} = \sqrt{1+\frac{1}{4}+\frac{4}{9}} = \frac{\sqrt{61}}{6}.$$ Over the rectangle of area $2$, $$A = 2\cdot\frac{\sqrt{61}}{6} = \boxed{\frac{\sqrt{61}}{3}}$$
