---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q303"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 3
question_label: "7.5 Exercise 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q303.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{3}{x^2-1} \, dx$$

## Hint

Factor $x^2-1 = (x-1)(x+1)$ and use one partial fraction for each linear factor.

## Solution

Factor the denominator:

$$\left(x - 1\right) \left(x + 1\right)$$

Set up the partial fractions:

$$\frac{3}{x^2-1} = \frac{A}{x - 1} + \frac{B}{x + 1}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{3}{x^2-1} = \frac{3}{2 \left(x - 1\right)} - \frac{3}{2 \left(x + 1\right)}$$

Integrate term by term:

$$\int \frac{3}{x^2-1} \, dx = \int \left(\frac{3}{2 \left(x - 1\right)} - \frac{3}{2 \left(x + 1\right)}\right) dx = \frac{3}{2}\ln\left|x - 1\right| - \frac{3}{2}\ln\left|x + 1\right| + C$$

$$\boxed{\frac{3}{2}\ln\left|x - 1\right| - \frac{3}{2}\ln\left|x + 1\right| + C}$$
