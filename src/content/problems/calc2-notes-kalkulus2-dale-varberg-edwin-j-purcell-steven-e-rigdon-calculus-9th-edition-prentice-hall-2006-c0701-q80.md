---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q80"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 5
question_label: "13.6 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q80.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the cylinder $x^2+z^2=9$ that is directly over the rectangle in the $xy$-plane with vertices $(0,0)$, $(2,0)$, $(2,3)$, and $(0,3)$

## Hint

Take $z=\sqrt{9-x^2}$ over the rectangle and use $\sqrt{1+z_x^2}=\frac{3}{\sqrt{9-x^2}}$.

## Solution

Take $z=\sqrt{9-x^2}$, so $z_x=-\frac{x}{\sqrt{9-x^2}}$ and $\sqrt{1+z_x^2}=\frac{3}{\sqrt{9-x^2}}$. Over the rectangle $0\le x\le 2$, $0\le y\le 3$, $$A = \int_0^3\int_0^2\frac{3}{\sqrt{9-x^2}}\,dx\,dy = 3\cdot 3\arcsin\frac{2}{3} = \boxed{9\arcsin\frac{2}{3}}$$
