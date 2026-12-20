---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q133"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 27
question_label: "4.5 Exercise 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q133.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-28, find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$f(x) = ax+b$; $[A,B]$

## Hint

The average of a linear function over an interval is its value at the midpoint.

## Solution

$$\bar f = \frac{1}{B-A}\int_A^B(ax+b)\,dx = \frac{1}{B-A}\left[\frac{a}{2}(B^2-A^2)+b(B-A)\right] = \frac{a(A+B)}{2}+b.$$
Solve $ac+b = \frac{a(A+B)}{2}+b$: if $a\neq0$, $\boxed{c = \frac{A+B}{2}}$, the midpoint of $[A,B]$; if $a=0$ every $c$ in $[A,B]$ works.
