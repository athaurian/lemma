---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q269"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q269.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 15–26, find the integrals (see Examples 4, 5, and 6).

$\displaystyle\int \frac{x^2}{x - 1}\,dx$

## Hint

Divide first: $x^2 = (x - 1)(x + 1) + 1$.

## Solution

Since $\frac{x^2}{x - 1} = \frac{x^2 - 1 + 1}{x - 1} = x + 1 + \frac{1}{x - 1}$,
$$\int \frac{x^2}{x - 1}\,dx = \int\left(x + 1 + \frac{1}{x - 1}\right)dx = \frac{x^2}{2} + x + \ln|x - 1| + C.$$

$$\boxed{\frac{x^2}{2} + x + \ln|x - 1| + C}$$
