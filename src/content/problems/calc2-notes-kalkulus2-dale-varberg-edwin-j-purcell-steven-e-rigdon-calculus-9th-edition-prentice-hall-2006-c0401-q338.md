---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q338"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 38
question_label: "7.5 Exercise 38"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q338.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int_4^6 \frac{x-17}{x^2+x-12} \, dx$$

## Hint

Factor $x^2+x-12 = (x+4)(x-3)$, decompose, and evaluate the antiderivative at the endpoints.

## Solution

The denominator factors as $x^2+x-12 = (x+4)(x-3)$, so

$$\frac{x-17}{(x+4)(x-3)} = \frac{A}{x+4} + \frac{B}{x-3}.$$

Multiplying out and substituting $x=-4$ and $x=3$ gives $A=3$, $B=-2$:

$$\frac{x-17}{x^2+x-12} = \frac{3}{x+4} - \frac{2}{x-3}.$$

Therefore

$$\int_4^6 \frac{x-17}{x^2+x-12} \, dx = \left[ 3\ln|x+4| - 2\ln|x-3| \right]_4^6$$

$$= (3\ln 10 - 2\ln 3) - (3\ln 8 - 2\ln 1) = 3\ln\frac{5}{4} - 2\ln 3 = \ln\frac{125}{576}.$$

$$\boxed{\ln\frac{125}{576}}$$
