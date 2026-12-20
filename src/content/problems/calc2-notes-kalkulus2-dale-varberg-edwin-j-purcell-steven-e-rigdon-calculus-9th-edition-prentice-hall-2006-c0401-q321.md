---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q321"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 21
question_label: "7.5 Exercise 21"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q321.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x+1}{(x-3)^2} \, dx$$

## Hint

A repeated linear factor needs one term for each power: $\frac{A}{x-3}+\frac{B}{(x-3)^2}$.

## Solution

Factor the denominator:

$$\left(x - 3\right)^{2}$$

Set up the partial fractions:

$$\frac{x+1}{(x-3)^2} = \frac{A}{x - 3} + \frac{B}{\left(x - 3\right)^{2}}$$

Multiplying by the denominator and equating coefficients gives:

$$\frac{x+1}{(x-3)^2} = \frac{1}{x - 3} + \frac{4}{\left(x - 3\right)^{2}}$$

Integrate term by term:

$$\int \frac{x+1}{(x-3)^2} \, dx = \int \left(\frac{1}{x - 3} + \frac{4}{\left(x - 3\right)^{2}}\right) dx = \ln\left|x - 3\right| - \frac{4}{x - 3} + C$$

$$\boxed{\ln\left|x - 3\right| - \frac{4}{x - 3} + C}$$
