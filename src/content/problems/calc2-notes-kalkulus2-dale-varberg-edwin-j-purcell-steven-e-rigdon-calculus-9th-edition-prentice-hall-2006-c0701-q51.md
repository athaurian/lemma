---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q51"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 12
question_label: "13.5 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q51.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-14, find the moments of inertia $I_x$, $I_y$, and $I_z$ for the lamina bounded by the given curves and with the indicated density $\delta$.

$y=x^2$, $y=4$; $\delta(x,y)=y$

## Hint

The region is $x^2\le y\le 4$ with $-2\le x\le 2$.

## Solution

$$I_x=\int_{-2}^{2}\int_{x^2}^{4}y^3\,dy\,dx = \frac{1}{4}\int_{-2}^{2}(256-x^8)\,dx = \boxed{\frac{2048}{9}}$$ $$I_y=\int_{-2}^{2}\int_{x^2}^{4}x^2y\,dy\,dx = \frac{1}{2}\int_{-2}^{2}x^2(16-x^4)\,dx = \boxed{\frac{512}{21}}$$ $$I_z=I_x+I_y=\boxed{\frac{15872}{63}}$$
