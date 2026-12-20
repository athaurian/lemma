---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q79"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 4
question_label: "13.6 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q79.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the surface $z=\sqrt{4-y^2}$ in the first octant that is directly above the circle $x^2+y^2=4$ in the $xy$-plane

## Hint

The region is the quarter disk $x,y\ge 0$, $x^2+y^2\le 4$, and the area element is $\frac{2}{\sqrt{4-y^2}}\,dx\,dy$.

## Solution

The part of $z=\sqrt{4-y^2}$ in the first octant lies above the quarter disk $x\ge 0$, $y\ge 0$, $x^2+y^2\le 4$. Since $\sqrt{1+z_x^2+z_y^2}=\frac{2}{\sqrt{4-y^2}}$, $$A = \int_0^2\int_0^{\sqrt{4-y^2}}\frac{2}{\sqrt{4-y^2}}\,dx\,dy = \int_0^2 2\,dy = \boxed{4}$$
