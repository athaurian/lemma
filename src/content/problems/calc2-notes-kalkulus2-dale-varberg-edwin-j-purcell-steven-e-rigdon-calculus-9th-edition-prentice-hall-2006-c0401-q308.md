---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q308"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 8
question_label: "7.5 Exercise 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q308.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x+\pi}{x^2-3\pi x+2\pi^2} \, dx$$

## Hint

Treat $\pi$ as an ordinary constant: $x^2-3\pi x+2\pi^2 = (x-\pi)(x-2\pi)$.

## Solution

Factor the denominator:

$$\left(x - 2 \pi\right) \left(x - \pi\right)$$

Set up the partial fractions:

$$\frac{x+\pi}{x^2-3\pi x+2\pi^2} = \frac{A}{x - 2 \pi} + \frac{B}{x - \pi}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{x+\pi}{x^2-3\pi x+2\pi^2} = \frac{3}{x - 2 \pi} - \frac{2}{x - \pi}$$

Integrate term by term:

$$\int \frac{x+\pi}{x^2-3\pi x+2\pi^2} \, dx = \int \left(\frac{3}{x - 2 \pi} - \frac{2}{x - \pi}\right) dx = 3\ln\left|x - 2 \pi\right| - 2\ln\left|x - \pi\right| + C$$

$$\boxed{3\ln\left|x - 2 \pi\right| - 2\ln\left|x - \pi\right| + C}$$
