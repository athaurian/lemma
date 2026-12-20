---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q319"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 319
question_label: "13.2 Exercise 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q319.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

16. $\displaystyle\int_{-1}^1\int_0^1 xe^{x^2}\,dx\,dy$

## Hint

The inner integral is $\frac{1}{2}\int_0^1 2x e^{x^2}\,dx$.

## Solution

Since the inner integrand does not depend on $y$,
$$\int_0^1 xe^{x^2}\,dx = \frac{1}{2}\left[e^{x^2}\right]_0^1 = \frac{e-1}{2}.$$
The outer integral contributes a factor $2$, so
$$\int_{-1}^1\int_0^1 xe^{x^2}\,dx\,dy = 2\cdot\frac{e-1}{2} = e-1.$$
