---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q325"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 25
question_label: "7.5 Exercise 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q325.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{3x^2-21x+32}{x^3-8x^2+16x} \, dx$$

## Hint

Factor $x^3-8x^2+16x = x(x-4)^2$: the repeated factor needs two terms.

## Solution

Factor the denominator:

$$x \left(x - 4\right)^{2}$$

Set up the partial fractions:

$$\frac{3x^2-21x+32}{x^3-8x^2+16x} = \frac{A}{x - 4} + \frac{B}{\left(x - 4\right)^{2}} + \frac{C}{x}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{3x^2-21x+32}{x^3-8x^2+16x} = \frac{1}{x - 4} - \frac{1}{\left(x - 4\right)^{2}} + \frac{2}{x}$$

Integrate term by term:

$$\int \frac{3x^2-21x+32}{x^3-8x^2+16x} \, dx = \int \left(\frac{1}{x - 4} - \frac{1}{\left(x - 4\right)^{2}} + \frac{2}{x}\right) dx = \ln\left|x - 4\right| + \frac{1}{x - 4} + 2\ln\left|x\right| + C$$

$$\boxed{\ln\left|x - 4\right| + \frac{1}{x - 4} + 2\ln\left|x\right| + C}$$
