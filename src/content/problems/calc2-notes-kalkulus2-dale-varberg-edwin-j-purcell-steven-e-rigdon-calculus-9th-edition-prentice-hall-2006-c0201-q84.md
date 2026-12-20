---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q84"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.8 - Antiderivatives"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 45
question_label: "3.8 Exercise 45"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q84.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 212)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the formula from Problem 43 to find
$$\int \left[\frac{x^2}{2\sqrt{x - 1}} + 2x\sqrt{x - 1}\right] dx.$$

## Hint

Match $f g' + g f'$ with $f = x^2$ and $g = \sqrt{x-1}$.

## Solution

Take $f(x) = x^2$ and $g(x) = \sqrt{x-1}$. Then $f'(x) = 2x$ and $g'(x) = \frac{1}{2\sqrt{x-1}}$, so the integrand is $f g' + g f'$. By Problem 43,
$$\int \left[\frac{x^2}{2\sqrt{x - 1}} + 2x\sqrt{x - 1}\right] dx = \boxed{x^2\sqrt{x-1} + C}.$$
