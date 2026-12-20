---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q52"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 13
question_label: "13.5 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q52.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-14, find the moments of inertia $I_x$, $I_y$, and $I_z$ for the lamina bounded by the given curves and with the indicated density $\delta$.

Square with vertices $(0,0)$, $(0,a)$, $(a,a)$, $(a,0)$; $\delta(x,y)=x+y$

## Hint

The square is $0\le x\le a$, $0\le y\le a$, and the density is symmetric in $x$ and $y$.

## Solution

$$I_x=\int_0^a\int_0^a y^2(x+y)\,dy\,dx = \frac{a^2}{2}\cdot\frac{a^3}{3}+a\cdot\frac{a^4}{4} = \boxed{\frac{5a^5}{12}}$$ By symmetry $I_y=\frac{5a^5}{12}$ as well, and $$I_z=I_x+I_y=\boxed{\frac{5a^5}{6}}$$
