---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q112"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 6
question_label: "4.5 Exercise 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q112.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-14, find the average value of the function on the given interval.

$f(x) = x+|x|$; $[-3,2]$

## Hint

$x+|x| = 0$ for $x\le 0$ and $2x$ for $x\ge 0$.

## Solution

Since $x+|x| = 0$ on $[-3,0]$ and $x+|x| = 2x$ on $[0,2]$:
$$\int_{-3}^{2}(x+|x|)\,dx = \int_0^2 2x\,dx = 4.$$
$$\bar f = \frac{1}{2-(-3)}\cdot 4 = \boxed{\frac45}.$$
