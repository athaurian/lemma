---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q731"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 31
question_label: "8.1 Exercise 31"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q731.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Using the concepts of Section 5.4, you can show that the surface area of the prolate spheroid gotten by rotating the ellipse $x^2/a^2+y^2/b^2=1$ $(a>b)$ about the $x$-axis is

$$A=2\pi b^2+2\pi ab\left[\frac{a}{\sqrt{a^2-b^2}}\arcsin\frac{\sqrt{a^2-b^2}}{a}\right]$$

What should $A$ approach as $a\to b^+$? Use l'Hôpital's Rule to show that this does happen.

## Hint

Put $u=\frac{\sqrt{a^2-b^2}}{a}$, so that the bracket becomes $\frac{\arcsin u}{u}$ and $u\to 0^+$ as $a\to b^+$.

## Solution

As $a\to b^+$, $u=\frac{\sqrt{a^2-b^2}}{a}\to 0^+$, and the bracket is

$$\frac{a}{\sqrt{a^2-b^2}}\arcsin\frac{\sqrt{a^2-b^2}}{a}=\frac{\arcsin u}{u}.$$

This is a $0/0$ form. Differentiating numerator and denominator,

$$\lim_{u\to 0^+}\frac{\arcsin u}{u}=\lim_{u\to 0^+}\frac{\frac{1}{\sqrt{1-u^2}}}{1}=1.$$

Hence

$$A\to 2\pi b^2+2\pi b\cdot b\cdot 1=4\pi b^2,$$

which is the surface area of the sphere of radius $b$, as expected when the ellipse becomes a circle.

$$\boxed{4\pi b^2}$$