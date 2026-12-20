---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q318"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 18
question_label: "7.5 Exercise 18"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q318.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x^3+x^2}{x^2+5x+6} \, dx$$

## Hint

Divide first: $\frac{x^3+x^2}{x^2+5x+6} = x-4+\frac{14x+24}{(x+2)(x+3)}$.

## Solution

Factor the denominator:

$$\left(x + 2\right) \left(x + 3\right)$$

The numerator has degree at least that of the denominator, so divide first, then decompose the remainder:

$$\frac{x^3+x^2}{x^2+5x+6} = -4 + x - \frac{4}{x + 2} + \frac{18}{x + 3}$$

Integrate term by term:

$$\int \frac{x^3+x^2}{x^2+5x+6} \, dx = \int \left(-4 + x - \frac{4}{x + 2} + \frac{18}{x + 3}\right) dx = - 4 x + \frac{x^{2}}{2} - 4\ln\left|x + 2\right| + 18\ln\left|x + 3\right| + C$$

$$\boxed{- 4 x + \frac{x^{2}}{2} - 4\ln\left|x + 2\right| + 18\ln\left|x + 3\right| + C}$$
