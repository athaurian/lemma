---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q109"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 3
question_label: "4.5 Exercise 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q109.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-14, find the average value of the function on the given interval.

$f(x) = \dfrac{x}{\sqrt{x^2+16}}$; $[0,3]$

## Hint

Substitute $u = x^2+16$, so $du = 2x\,dx$.

## Solution

With $u = x^2+16$, $du = 2x\,dx$:
$$\bar f = \frac13\int_0^3 \frac{x\,dx}{\sqrt{x^2+16}} = \frac13\cdot\frac12\int_{16}^{25} u^{-1/2}\,du = \frac16\left[2\sqrt u\right]_{16}^{25} = \frac13(5-4) = \boxed{\frac13}.$$
