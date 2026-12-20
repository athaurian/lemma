---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q271"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q271.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 15–26, find the integrals (see Examples 4, 5, and 6).

$\displaystyle\int \frac{x^4}{x + 4}\,dx$

## Hint

Divide $x^4$ by $x + 4$ to reduce the integrand to a polynomial plus a remainder of the form $\frac{k}{x + 4}$.

## Solution

Polynomial division gives
$$x^4 = (x + 4)(x^3 - 4x^2 + 16x - 64) + 256,$$
so
$$\frac{x^4}{x + 4} = x^3 - 4x^2 + 16x - 64 + \frac{256}{x + 4}.$$

Integrating term by term,
$$\int \frac{x^4}{x + 4}\,dx = \frac{x^4}{4} - \frac{4x^3}{3} + 8x^2 - 64x + 256\ln|x + 4| + C.$$

$$\boxed{\frac{x^4}{4} - \frac{4x^3}{3} + 8x^2 - 64x + 256\ln|x + 4| + C}$$
