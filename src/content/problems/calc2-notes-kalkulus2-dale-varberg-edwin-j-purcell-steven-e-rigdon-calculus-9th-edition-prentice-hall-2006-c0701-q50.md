---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q50"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 11
question_label: "13.5 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q50.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-14, find the moments of inertia $I_x$, $I_y$, and $I_z$ for the lamina bounded by the given curves and with the indicated density $\delta$.

$y=\sqrt{x}$, $x=9$, $y=0$; $\delta(x,y)=x+y$

## Hint

The region is $0\le y\le\sqrt{x}$, $0\le x\le 9$. Use $I_x=\iint y^2\delta\,dA$, $I_y=\iint x^2\delta\,dA$, $I_z=I_x+I_y$.

## Solution

$$I_x=\int_0^9\int_0^{\sqrt{x}} y^2(x+y)\,dy\,dx = \int_0^9\left(\frac{x^{5/2}}{3}+\frac{x^2}{4}\right)dx = \boxed{\frac{7533}{28}}$$ $$I_y=\int_0^9\int_0^{\sqrt{x}} x^2(x+y)\,dy\,dx = \int_0^9\left(x^{7/2}+\frac{x^3}{2}\right)dx = \boxed{\frac{41553}{8}}$$ $$I_z=I_x+I_y=\boxed{\frac{305937}{56}}$$
