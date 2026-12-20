---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q77"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 2
question_label: "13.6 Exercise 2"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q77.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the plane $3x-2y+6z=12$ that is bounded by the planes $x=0$, $y=0$, and $3x+2y=12$

## Hint

Solve for $z$ and integrate the constant $\sqrt{1+z_x^2+z_y^2}$ over the triangle with intercepts $(4,0)$ and $(0,6)$.

## Solution

Here $z=2-\frac{x}{2}+\frac{y}{3}$, so $z_x=-\frac{1}{2}$, $z_y=\frac{1}{3}$ and $$\sqrt{1+z_x^2+z_y^2} = \sqrt{1+\frac{1}{4}+\frac{1}{9}} = \frac{7}{6}.$$ The triangle $x\ge 0$, $y\ge 0$, $3x+2y\le 12$ has area $\frac{1}{2}\cdot 4\cdot 6=12$. Therefore $$A = 12\cdot\frac{7}{6} = \boxed{14}$$
