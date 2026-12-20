---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q304"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 4
question_label: "7.5 Exercise 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q304.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{5x}{2x^3+6x^2} \, dx$$

## Hint

Cancel the common factor $x$ first: $\frac{5x}{2x^2(x+3)} = \frac{5}{2x(x+3)}$, then decompose over $x$ and $x+3$.

## Solution

Factor the denominator:

$$2 x \left(x + 3\right)$$

Set up the partial fractions:

$$\frac{5x}{2x^3+6x^2} = \frac{A}{x} + \frac{B}{x + 3}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{5x}{2x^3+6x^2} = \frac{5}{6 x} - \frac{5}{6 \left(x + 3\right)}$$

Integrate term by term:

$$\int \frac{5x}{2x^3+6x^2} \, dx = \int \left(\frac{5}{6 x} - \frac{5}{6 \left(x + 3\right)}\right) dx = \frac{5}{6}\ln\left|x\right| - \frac{5}{6}\ln\left|x + 3\right| + C$$

$$\boxed{\frac{5}{6}\ln\left|x\right| - \frac{5}{6}\ln\left|x + 3\right| + C}$$
