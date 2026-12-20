---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q513"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 39
question_label: "7.6 Exercise 39"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q513.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a CAS to evaluate the definite integrals in Problems 31-40. If the CAS does not give an exact answer in terms of elementary functions, give a numerical approximation.

$$\int_2^3 \frac{x^2+2x-1}{x^2-2x+1}\,dx$$

## Hint

Divide first, since the denominator is $(x-1)^2$.

## Solution

Since $x^2+2x-1 = (x^2-2x+1)+(4x-2)$ and $4x-2 = 4(x-1)+2$,

$$\frac{x^2+2x-1}{(x-1)^2} = 1+\frac{4}{x-1}+\frac{2}{(x-1)^2}.$$

Hence

$$\int_2^3\left(1+\frac{4}{x-1}+\frac{2}{(x-1)^2}\right)dx = \left[x+4\ln|x-1|-\frac{2}{x-1}\right]_2^3 = (3+4\ln2-1)-(2-2) = \boxed{2+4\ln 2}$$
