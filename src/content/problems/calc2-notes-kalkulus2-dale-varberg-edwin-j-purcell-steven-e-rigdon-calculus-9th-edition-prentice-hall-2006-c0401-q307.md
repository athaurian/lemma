---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q307"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 7
question_label: "7.5 Exercise 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q307.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{3x-13}{x^2+3x-10} \, dx$$

## Hint

Factor $x^2+3x-10 = (x-2)(x+5)$ and solve for the two numerators.

## Solution

Factor the denominator:

$$\left(x - 2\right) \left(x + 5\right)$$

Set up the partial fractions:

$$\frac{3x-13}{x^2+3x-10} = \frac{A}{x - 2} + \frac{B}{x + 5}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{3x-13}{x^2+3x-10} = - \frac{1}{x - 2} + \frac{4}{x + 5}$$

Integrate term by term:

$$\int \frac{3x-13}{x^2+3x-10} \, dx = \int \left(- \frac{1}{x - 2} + \frac{4}{x + 5}\right) dx = -\ln\left|x - 2\right| + 4\ln\left|x + 5\right| + C$$

$$\boxed{-\ln\left|x - 2\right| + 4\ln\left|x + 5\right| + C}$$
