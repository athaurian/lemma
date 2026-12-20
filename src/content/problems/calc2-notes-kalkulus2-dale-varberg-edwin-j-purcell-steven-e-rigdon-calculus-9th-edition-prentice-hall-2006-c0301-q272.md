---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q272"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q272.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 15–26, find the integrals (see Examples 4, 5, and 6).

$\displaystyle\int \frac{x^3 + x^2}{x + 2}\,dx$

## Hint

Divide the numerator by $x + 2$ first.

## Solution

Polynomial division gives
$$x^3 + x^2 = (x + 2)(x^2 - x + 2) - 4,$$
so
$$\frac{x^3 + x^2}{x + 2} = x^2 - x + 2 - \frac{4}{x + 2}.$$

Integrating term by term,
$$\int \frac{x^3 + x^2}{x + 2}\,dx = \frac{x^3}{3} - \frac{x^2}{2} + 2x - 4\ln|x + 2| + C.$$

$$\boxed{\frac{x^3}{3} - \frac{x^2}{2} + 2x - 4\ln|x + 2| + C}$$
