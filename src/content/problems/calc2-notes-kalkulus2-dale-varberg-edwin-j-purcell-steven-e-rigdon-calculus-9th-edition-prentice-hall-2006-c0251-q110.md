---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q110"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 4
question_label: "4.5 Exercise 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q110.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-14, find the average value of the function on the given interval.

$f(x) = \dfrac{x^2}{\sqrt{x^3+16}}$; $[0,2]$

## Hint

Substitute $u = x^3+16$, so $du = 3x^2\,dx$.

## Solution

With $u = x^3+16$, $du = 3x^2\,dx$:
$$\bar f = \frac12\int_0^2 \frac{x^2\,dx}{\sqrt{x^3+16}} = \frac12\cdot\frac13\int_{16}^{24} u^{-1/2}\,du = \frac16\left[2\sqrt u\right]_{16}^{24} = \frac13(2\sqrt6-4) = \boxed{\frac{2\sqrt6-4}{3}}.$$
