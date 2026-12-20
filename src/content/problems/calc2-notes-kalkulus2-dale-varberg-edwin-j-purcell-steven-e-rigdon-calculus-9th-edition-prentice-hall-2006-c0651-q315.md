---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q315"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 315
question_label: "13.2 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q315.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

12. $\displaystyle\int_0^1\int_0^1 \frac{y}{(xy+1)^2}\,dx\,dy$

## Hint

For fixed $y$, note that $\frac{y}{(xy+1)^2} = -\frac{\partial}{\partial x}\frac{1}{xy+1}$.

## Solution

For fixed $y$,
$$\int_0^1 \frac{y}{(xy+1)^2}\,dx = \left[-\frac{1}{xy+1}\right]_0^1 = 1-\frac{1}{y+1} = \frac{y}{y+1}.$$
Then
$$\int_0^1 \frac{y}{y+1}\,dy = \int_0^1 \left(1-\frac{1}{y+1}\right)dy = \big[y-\ln(y+1)\big]_0^1 = 1-\ln 2.$$
