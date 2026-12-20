---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q326"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 26
question_label: "7.5 Exercise 26"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q326.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x^2+19x+10}{2x^4+5x^3} \, dx$$

## Hint

Factor $2x^4+5x^3 = x^3(2x+5)$: the factor $x^3$ needs three terms.

## Solution

Factor the denominator:

$$x^{3} \left(2 x + 5\right)$$

Set up the partial fractions:

$$\frac{x^2+19x+10}{2x^4+5x^3} = \frac{A}{x} + \frac{B}{x^{2}} + \frac{C}{x^{3}} + \frac{D}{x + \frac{5}{2}}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{x^2+19x+10}{2x^4+5x^3} = - \frac{1}{x} + \frac{2}{x^{3}} + \frac{3}{x^{2}} + \frac{2}{2 x + 5}$$

Integrate term by term:

$$\int \frac{x^2+19x+10}{2x^4+5x^3} \, dx = \int \left(- \frac{1}{x} + \frac{2}{x^{3}} + \frac{3}{x^{2}} + \frac{2}{2 x + 5}\right) dx = -\ln\left|x\right| - \frac{1}{x^{2}} - \frac{3}{x} + \ln\left|x + \frac{5}{2}\right| + C$$

$$\boxed{-\ln\left|x\right| - \frac{1}{x^{2}} - \frac{3}{x} + \ln\left|x + \frac{5}{2}\right| + C}$$
