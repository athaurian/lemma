---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q88"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 13
question_label: "13.6 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q88.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the saddle $az=x^2-y^2$ inside the cylinder $x^2+y^2=a^2$, $a>0$

## Hint

$z=(x^2-y^2)/a$, so $\sqrt{1+z_x^2+z_y^2}=\sqrt{1+4r^2/a^2}$.

## Solution

With $z=\frac{x^2-y^2}{a}$, $z_x=\frac{2x}{a}$, $z_y=-\frac{2y}{a}$ and $$\sqrt{1+z_x^2+z_y^2} = \sqrt{1+\frac{4r^2}{a^2}}.$$ Then $$A = \int_0^{2\pi}\int_0^a\sqrt{1+\frac{4r^2}{a^2}}\,r\,dr\,d\theta = 2\pi\cdot\frac{a^2}{12}\left(5\sqrt{5}-1\right) = \boxed{\frac{\pi a^2(5\sqrt{5}-1)}{6}}$$
