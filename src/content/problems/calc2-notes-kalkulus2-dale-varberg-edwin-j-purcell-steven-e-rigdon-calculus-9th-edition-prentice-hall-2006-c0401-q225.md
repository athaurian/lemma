---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q225"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 25
question_label: "7.4 Exercise 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q225.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-26, use the method of completing the square, along with a trigonometric substitution if needed, to evaluate each integral.

$$\int\frac{2x+1}{x^{2}+2x+2}\,dx$$

## Hint

Write $2x+1 = (2x+2)-1$ and split.

## Solution

Since $x^{2}+2x+2 = (x+1)^{2}+1$, write $2x+1 = (2x+2)-1$. Then

$$\int\frac{2x+1}{x^{2}+2x+2}\,dx = \int\frac{2x+2}{x^{2}+2x+2}\,dx-\int\frac{dx}{(x+1)^{2}+1}.$$

The first integral is $\ln\left(x^{2}+2x+2\right)$ (the numerator is the derivative of the denominator), and the second is $\arctan(x+1)$. Therefore

$$\boxed{\int\frac{2x+1}{x^{2}+2x+2}\,dx = \ln\left(x^{2}+2x+2\right)-\arctan(x+1)+C}.$$
