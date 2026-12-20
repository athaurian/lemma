---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q83"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 8
question_label: "13.6 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q83.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the surface $z=x^2/4+4$ that is cut off by the planes $x=0$, $x=1$, $y=0$, and $y=2$

## Hint

Over $0\le x\le 1$, $0\le y\le 2$, use $\sqrt{1+z_x^2}=\sqrt{1+x^2/4}$.

## Solution

Here $z_x=\frac{x}{2}$ and $z_y=0$, so over the rectangle $0\le x\le 1$, $0\le y\le 2$, $$A = \int_0^2\int_0^1\sqrt{1+\frac{x^2}{4}}\,dx\,dy = 2\left[\frac{x}{2}\sqrt{1+\frac{x^2}{4}}+2\operatorname{arsinh}\frac{x}{2}\right]_0^1 = \boxed{\frac{\sqrt{5}}{2}+2\ln\frac{1+\sqrt{5}}{2}}$$
