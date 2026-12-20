---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q302"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 2
question_label: "7.5 Exercise 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q302.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{2}{x^2+3x} \, dx$$

## Hint

Factor $x^2+3x = x(x+3)$ and split the integrand into $\frac{A}{x} + \frac{B}{x+3}$.

## Solution

Factor the denominator:

$$x \left(x + 3\right)$$

Set up the partial fractions:

$$\frac{2}{x^2+3x} = \frac{A}{x} + \frac{B}{x + 3}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{2}{x^2+3x} = \frac{2}{3 x} - \frac{2}{3 \left(x + 3\right)}$$

Integrate term by term:

$$\int \frac{2}{x^2+3x} \, dx = \int \left(\frac{2}{3 x} - \frac{2}{3 \left(x + 3\right)}\right) dx = \frac{2}{3}\ln\left|x\right| - \frac{2}{3}\ln\left|x + 3\right| + C$$

$$\boxed{\frac{2}{3}\ln\left|x\right| - \frac{2}{3}\ln\left|x + 3\right| + C}$$
