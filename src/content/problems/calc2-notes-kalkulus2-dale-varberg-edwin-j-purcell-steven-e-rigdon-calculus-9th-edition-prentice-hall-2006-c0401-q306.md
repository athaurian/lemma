---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q306"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 6
question_label: "7.5 Exercise 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q306.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x-7}{x^2-x-12} \, dx$$

## Hint

Factor $x^2-x-12 = (x-4)(x+3)$ and use one partial fraction for each linear factor.

## Solution

Factor the denominator:

$$\left(x - 4\right) \left(x + 3\right)$$

Set up the partial fractions:

$$\frac{x-7}{x^2-x-12} = \frac{A}{x - 4} + \frac{B}{x + 3}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{x-7}{x^2-x-12} = - \frac{3}{7 \left(x - 4\right)} + \frac{10}{7 \left(x + 3\right)}$$

Integrate term by term:

$$\int \frac{x-7}{x^2-x-12} \, dx = \int \left(- \frac{3}{7 \left(x - 4\right)} + \frac{10}{7 \left(x + 3\right)}\right) dx = - \frac{3}{7}\ln\left|x - 4\right| + \frac{10}{7}\ln\left|x + 3\right| + C$$

$$\boxed{- \frac{3}{7}\ln\left|x - 4\right| + \frac{10}{7}\ln\left|x + 3\right| + C}$$
