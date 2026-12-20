---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q85"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.8 - Antiderivatives"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 46
question_label: "3.8 Exercise 46"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q85.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 212)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the formula from Problem 43 to find
$$\int \left[\frac{-x^3}{(2x+5)^{3/2}} + \frac{3x^2}{\sqrt{2x+5}}\right] dx.$$

## Hint

Match $f g' + g f'$ with $f = x^3$ and $g = (2x+5)^{-1/2}$.

## Solution

Take $f(x) = x^3$ and $g(x) = \frac{1}{\sqrt{2x+5}}$. Then $f'(x) = 3x^2$ and $g'(x) = -(2x+5)^{-3/2}$, so the integrand is $f g' + g f'$. By Problem 43,
$$\int \left[\frac{-x^3}{(2x+5)^{3/2}} + \frac{3x^2}{\sqrt{2x+5}}\right] dx = \boxed{\frac{x^3}{\sqrt{2x+5}} + C}.$$
