---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q53"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 14
question_label: "13.5 Exercise 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q53.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-14, find the moments of inertia $I_x$, $I_y$, and $I_z$ for the lamina bounded by the given curves and with the indicated density $\delta$.

Triangle with vertices $(0,0)$, $(0,a)$, $(a,0)$; $\delta(x,y)=x^2+y^2$

## Hint

The triangle is $0le yle a-x$, $0le xle a$, and the density is symmetric in $x$ and $y$.

## Solution

$$I_x=\int_0^a\int_0^{a-x}y^2(x^2+y^2)\,dy\,dx = \int_0^a\left[\frac{x^2(a-x)^3}{3}+\frac{(a-x)^5}{5}\right]dx = \boxed{\frac{7a^6}{180}}$$ By symmetry $I_y=\frac{7a^6}{180}$ as well, and $$I_z=I_x+I_y=\boxed{\frac{7a^6}{90}}$$
