---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q309"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 9
question_label: "7.5 Exercise 9"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q309.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{2x+21}{2x^2+9x-5} \, dx$$

## Hint

Factor $2x^2+9x-5 = (2x-1)(x+5)$ and write $\frac{A}{2x-1} + \frac{B}{x+5}$.

## Solution

Factor the denominator:

$$\left(x + 5\right) \left(2 x - 1\right)$$

Set up the partial fractions:

$$\frac{2x+21}{2x^2+9x-5} = \frac{A}{x - \frac{1}{2}} + \frac{B}{x + 5}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{2x+21}{2x^2+9x-5} = \frac{4}{2 x - 1} - \frac{1}{x + 5}$$

Integrate term by term:

$$\int \frac{2x+21}{2x^2+9x-5} \, dx = \int \left(\frac{4}{2 x - 1} - \frac{1}{x + 5}\right) dx = 2\ln\left|x - \frac{1}{2}\right| - \ln\left|x + 5\right| + C$$

$$\boxed{2\ln\left|x - \frac{1}{2}\right| - \ln\left|x + 5\right| + C}$$
