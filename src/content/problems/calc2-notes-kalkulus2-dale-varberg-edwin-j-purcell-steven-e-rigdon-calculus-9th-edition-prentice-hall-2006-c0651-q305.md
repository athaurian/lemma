---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q305"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 305
question_label: "13.2 Exercise 2"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q305.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

2. $\displaystyle\int_{-2}^2\int_0^1 (9-x^2)\,dy\,dx$

## Hint

The integrand does not depend on $y$, so the inner integral contributes only a factor $1$.

## Solution

The inner integral is with respect to $y$:
$$\int_0^1 (9-x^2)\,dy = 9-x^2.$$
Then
$$\int_{-2}^2 (9-x^2)\,dx = \left[9x-\frac{x^3}{3}\right]_{-2}^2 = \left(18-\frac{8}{3}\right)-\left(-18+\frac{8}{3}\right) = 36-\frac{16}{3} = \frac{92}{3}.$$
