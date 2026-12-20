---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q311"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 11
question_label: "7.5 Exercise 11"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q311.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{17x-3}{3x^2+x-2} \, dx$$

## Hint

Factor $3x^2+x-2 = (3x-2)(x+1)$ and solve for the two numerators.

## Solution

Factor the denominator:

$$\left(x + 1\right) \left(3 x - 2\right)$$

Set up the partial fractions:

$$\frac{17x-3}{3x^2+x-2} = \frac{A}{x - \frac{2}{3}} + \frac{B}{x + 1}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{17x-3}{3x^2+x-2} = \frac{5}{3 x - 2} + \frac{4}{x + 1}$$

Integrate term by term:

$$\int \frac{17x-3}{3x^2+x-2} \, dx = \int \left(\frac{5}{3 x - 2} + \frac{4}{x + 1}\right) dx = \frac{5}{3}\ln\left|x - \frac{2}{3}\right| + 4\ln\left|x + 1\right| + C$$

$$\boxed{\frac{5}{3}\ln\left|x - \frac{2}{3}\right| + 4\ln\left|x + 1\right| + C}$$
