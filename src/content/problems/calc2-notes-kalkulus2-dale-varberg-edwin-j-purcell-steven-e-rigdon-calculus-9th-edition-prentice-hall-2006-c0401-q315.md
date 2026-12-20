---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q315"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 15
question_label: "7.5 Exercise 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q315.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{6x^2+22x-23}{(2x-1)(x^2+x-6)} \, dx$$

## Hint

Factor $x^2+x-6 = (x+3)(x-2)$ to get three distinct linear factors.

## Solution

Factor the denominator:

$$\left(x - 2\right) \left(x + 3\right) \left(2 x - 1\right)$$

Set up the partial fractions:

$$\frac{6x^2+22x-23}{(2x-1)(x^2+x-6)} = \frac{A}{x - 2} + \frac{B}{x - \frac{1}{2}} + \frac{C}{x + 3}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{6x^2+22x-23}{(2x-1)(x^2+x-6)} = \frac{3}{x - 2} + \frac{2}{2 x - 1} - \frac{1}{x + 3}$$

Integrate term by term:

$$\int \frac{6x^2+22x-23}{(2x-1)(x^2+x-6)} \, dx = \int \left(\frac{3}{x - 2} + \frac{2}{2 x - 1} - \frac{1}{x + 3}\right) dx = 3\ln\left|x - 2\right| + \ln\left|x - \frac{1}{2}\right| - \ln\left|x + 3\right| + C$$

$$\boxed{3\ln\left|x - 2\right| + \ln\left|x - \frac{1}{2}\right| - \ln\left|x + 3\right| + C}$$
