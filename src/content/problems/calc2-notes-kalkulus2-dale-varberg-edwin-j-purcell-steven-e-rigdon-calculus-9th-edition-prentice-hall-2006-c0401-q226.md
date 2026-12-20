---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q226"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 26
question_label: "7.4 Exercise 26"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q226.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-26, use the method of completing the square, along with a trigonometric substitution if needed, to evaluate each integral.

$$\int\frac{2x-1}{x^{2}-6x+18}\,dx$$

## Hint

Write $2x-1 = (2x-6)+5$ and complete the square in the denominator.

## Solution

Since $x^{2}-6x+18 = (x-3)^{2}+9$, write $2x-1 = (2x-6)+5$. Then

$$\int\frac{2x-1}{x^{2}-6x+18}\,dx = \int\frac{2x-6}{x^{2}-6x+18}\,dx+5\int\frac{dx}{(x-3)^{2}+9}.$$

The first integral is $\ln\left(x^{2}-6x+18\right)$ because the numerator is the derivative of the denominator. For the second, with $u = x-3$ and $a = 3$,

$$5\int\frac{dx}{(x-3)^{2}+9} = \frac{5}{3}\arctan\frac{x-3}{3}.$$

Therefore

$$\boxed{\int\frac{2x-1}{x^{2}-6x+18}\,dx = \ln\left(x^{2}-6x+18\right)+\frac{5}{3}\arctan\frac{x-3}{3}+C}.$$
