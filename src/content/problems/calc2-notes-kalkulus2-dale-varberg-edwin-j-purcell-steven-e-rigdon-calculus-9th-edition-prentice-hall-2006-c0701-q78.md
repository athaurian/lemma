---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q78"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 3
question_label: "13.6 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q78.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the surface $z=\sqrt{4-y^2}$ that is directly above the square in the $xy$-plane with vertices $(1,0)$, $(2,0)$, $(2,1)$, and $(1,1)$

## Hint

The square is $1\le x\le 2$, $0\le y\le 1$, and $\sqrt{1+z_x^2+z_y^2}=\frac{2}{\sqrt{4-y^2}}$.

## Solution

With $z=\sqrt{4-y^2}$, $z_x=0$ and $z_y=-\frac{y}{\sqrt{4-y^2}}$, so $$\sqrt{1+z_x^2+z_y^2} = \sqrt{\frac{4}{4-y^2}} = \frac{2}{\sqrt{4-y^2}}.$$ Over the square $1\le x\le 2$, $0\le y\le 1$, $$A = \int_0^1\int_1^2\frac{2}{\sqrt{4-y^2}}\,dx\,dy = 2\int_0^1\frac{dy}{\sqrt{4-y^2}} = 2\arcsin\frac{1}{2} = \boxed{\frac{\pi}{3}}$$
