---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q263"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q263.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 15–26, find the integrals (see Examples 4, 5, and 6).

$\displaystyle\int \frac{6v + 9}{3v^2 + 9v}\,dv$

## Hint

The numerator is the derivative of the denominator, so substitute $u = 3v^2 + 9v$.

## Solution

Let $u = 3v^2 + 9v$. Then $du = (6v + 9)\,dv$ and
$$\int \frac{6v + 9}{3v^2 + 9v}\,dv = \int \frac{du}{u} = \ln|u| + C = \ln|3v^2 + 9v| + C.$$

Since $3v^2 + 9v = 3v(v + 3)$, the answer can also be written $\ln|v(v + 3)| + C$, absorbing $\ln 3$ into the constant.

$$\boxed{\ln|3v^2 + 9v| + C = \ln|v(v + 3)| + C}$$
