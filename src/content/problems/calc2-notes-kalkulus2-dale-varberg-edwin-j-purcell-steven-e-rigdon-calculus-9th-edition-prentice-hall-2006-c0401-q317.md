---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q317"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 17
question_label: "7.5 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q317.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x^3}{x^2+x-2} \, dx$$

## Hint

The numerator has higher degree, so divide first: $\frac{x^3}{x^2+x-2} = x-1+\frac{3x-2}{(x-1)(x+2)}$.

## Solution

Factor the denominator:

$$\left(x - 1\right) \left(x + 2\right)$$

The numerator has degree at least that of the denominator, so divide first, then decompose the remainder:

$$\frac{x^3}{x^2+x-2} = -1 + x + \frac{1}{3 \left(x - 1\right)} + \frac{8}{3 \left(x + 2\right)}$$

Integrate term by term:

$$\int \frac{x^3}{x^2+x-2} \, dx = \int \left(-1 + x + \frac{1}{3 \left(x - 1\right)} + \frac{8}{3 \left(x + 2\right)}\right) dx = - x + \frac{x^{2}}{2} + \frac{1}{3}\ln\left|x - 1\right| + \frac{8}{3}\ln\left|x + 2\right| + C$$

$$\boxed{- x + \frac{x^{2}}{2} + \frac{1}{3}\ln\left|x - 1\right| + \frac{8}{3}\ln\left|x + 2\right| + C}$$
