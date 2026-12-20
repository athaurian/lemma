---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q124"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 18
question_label: "4.5 Exercise 18"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q124.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-28, find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$f(x) = x(1-x)$; $[0,1]$

## Hint

The average is $\frac16$; then solve $c(1-c) = \frac16$.

## Solution

$$\bar f = \int_0^1(x-x^2)\,dx = \frac12-\frac13 = \frac16.$$
Solve $c-c^2 = \frac16$, i.e. $c^2-c+\frac16 = 0$: $c = \frac{1\pm\sqrt{1-2/3}}{2} = \boxed{\frac{1}{2}\left(1\pm\frac{1}{\sqrt3}\right)}$, both in $[0,1]$.
