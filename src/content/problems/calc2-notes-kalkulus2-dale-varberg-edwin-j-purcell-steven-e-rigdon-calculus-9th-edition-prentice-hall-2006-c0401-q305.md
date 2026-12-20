---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q305"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 5
question_label: "7.5 Exercise 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q305.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x-11}{x^2+3x-4} \, dx$$

## Hint

Factor $x^2+3x-4 = (x-1)(x+4)$ and split the integrand into $\frac{A}{x-1} + \frac{B}{x+4}$.

## Solution

Factor the denominator:

$$\left(x - 1\right) \left(x + 4\right)$$

Set up the partial fractions:

$$\frac{x-11}{x^2+3x-4} = \frac{A}{x - 1} + \frac{B}{x + 4}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{x-11}{x^2+3x-4} = - \frac{2}{x - 1} + \frac{3}{x + 4}$$

Integrate term by term:

$$\int \frac{x-11}{x^2+3x-4} \, dx = \int \left(- \frac{2}{x - 1} + \frac{3}{x + 4}\right) dx = -2\ln\left|x - 1\right| + 3\ln\left|x + 4\right| + C$$

$$\boxed{-2\ln\left|x - 1\right| + 3\ln\left|x + 4\right| + C}$$
