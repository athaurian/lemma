---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q332"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 32
question_label: "7.5 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q332.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x^3-8x^2-1}{(x+3)(x^2-4x+5)} \, dx$$

## Hint

Equal degrees: divide first, then decompose the remainder over $(x+3)$ and the irreducible $x^2-4x+5$.

## Solution

The numerator and denominator both have degree $3$, so divide first. Since

$$(x+3)(x^2-4x+5) = x^3-x^2-7x+15,$$

we get

$$\frac{x^3-8x^2-1}{(x+3)(x^2-4x+5)} = 1 + \frac{-7x^2+7x-16}{(x+3)(x^2-4x+5)}.$$

The factor $x^2-4x+5 = (x-2)^2+1$ is irreducible, so set up

$$\frac{-7x^2+7x-16}{(x+3)(x^2-4x+5)} = \frac{A}{x+3} + \frac{Bx+C}{x^2-4x+5}.$$

Multiplying out and equating coefficients gives $A=-\frac{50}{13}$, $B=-\frac{41}{13}$, $C=\frac{14}{13}$, so

$$\frac{x^3-8x^2-1}{(x+3)(x^2-4x+5)} = 1 - \frac{50}{13(x+3)} - \frac{41x-14}{13(x^2-4x+5)}.$$

For the last term write $41x-14 = \frac{41}{2}(2x-4) + 68$:

$$-\frac{41x-14}{13(x^2-4x+5)} = -\frac{41}{26}\cdot\frac{2x-4}{x^2-4x+5} - \frac{68}{13}\cdot\frac{1}{(x-2)^2+1}.$$

Integrating:

$$\int \frac{x^3-8x^2-1}{(x+3)(x^2-4x+5)} \, dx = x - \frac{50}{13}\ln|x+3| - \frac{41}{26}\ln(x^2-4x+5) - \frac{68}{13}\arctan(x-2) + C$$

$$\boxed{x - \frac{50}{13}\ln|x+3| - \frac{41}{26}\ln(x^2-4x+5) - \frac{68}{13}\arctan(x-2) + C}$$
