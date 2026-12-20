---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q320"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 20
question_label: "7.5 Exercise 20"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q320.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x^6+4x^3+4}{x^3-4x^2} \, dx$$

## Hint

Divide first: the quotient is a cubic and the remainder is $\frac{272x^2+4}{x^2(x-4)}$.

## Solution

Factor the denominator:

$$x^{2} \left(x - 4\right)$$

The numerator has degree at least that of the denominator, so divide first, then decompose the remainder:

$$\frac{x^6+4x^3+4}{x^3-4x^2} = 68 + x^{3} + 4 x^{2} + 16 x + \frac{1089}{4 \left(x - 4\right)} - \frac{1}{x^{2}} - \frac{1}{4 x}$$

Integrate term by term:

$$\int \frac{x^6+4x^3+4}{x^3-4x^2} \, dx = \int \left(68 + x^{3} + 4 x^{2} + 16 x + \frac{1089}{4 \left(x - 4\right)} - \frac{1}{x^{2}} - \frac{1}{4 x}\right) dx = 68 x + \frac{x^{4}}{4} + \frac{4 x^{3}}{3} + 8 x^{2} + \frac{1089}{4}\ln\left|x - 4\right| + \frac{1}{x} - \frac{1}{4}\ln\left|x\right| + C$$

$$\boxed{68 x + \frac{x^{4}}{4} + \frac{4 x^{3}}{3} + 8 x^{2} + \frac{1089}{4}\ln\left|x - 4\right| + \frac{1}{x} - \frac{1}{4}\ln\left|x\right| + C}$$
