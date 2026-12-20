---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q314"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 14
question_label: "7.5 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q314.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{7x^2+2x-3}{(2x-1)(3x+2)(x-3)} \, dx$$

## Hint

The denominator is already a product of three distinct linear factors, so use $\frac{A}{2x-1}+\frac{B}{3x+2}+\frac{C}{x-3}$.

## Solution

Factor the denominator:

$$\left(x - 3\right) \left(2 x - 1\right) \left(3 x + 2\right)$$

Set up the partial fractions:

$$\frac{7x^2+2x-3}{(2x-1)(3x+2)(x-3)} = \frac{A}{x - 3} + \frac{B}{x - \frac{1}{2}} + \frac{C}{x + \frac{2}{3}}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{7x^2+2x-3}{(2x-1)(3x+2)(x-3)} = \frac{6}{5 \left(x - 3\right)} + \frac{1}{35 \left(2 x - 1\right)} - \frac{1}{7 \left(3 x + 2\right)}$$

Integrate term by term:

$$\int \frac{7x^2+2x-3}{(2x-1)(3x+2)(x-3)} \, dx = \int \left(\frac{6}{5 \left(x - 3\right)} + \frac{1}{35 \left(2 x - 1\right)} - \frac{1}{7 \left(3 x + 2\right)}\right) dx = \frac{6}{5}\ln\left|x - 3\right| + \frac{1}{70}\ln\left|x - \frac{1}{2}\right| - \frac{1}{21}\ln\left|x + \frac{2}{3}\right| + C$$

$$\boxed{\frac{6}{5}\ln\left|x - 3\right| + \frac{1}{70}\ln\left|x - \frac{1}{2}\right| - \frac{1}{21}\ln\left|x + \frac{2}{3}\right| + C}$$
