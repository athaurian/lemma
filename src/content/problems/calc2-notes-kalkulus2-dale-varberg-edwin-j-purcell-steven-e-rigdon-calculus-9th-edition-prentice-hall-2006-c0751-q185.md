---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q185"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 21
question_label: "15.1 Exercise 21"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q185.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 788)"
rubric_files: []
has_diagram: false
---

## Problem

Solve $x^2y'' + 5xy' + 4y = 0$ by first making the substitution $x = e^z$.

## Hint

With $x = e^z$, the Euler equation gets the auxiliary equation $m(m-1) + 5m + 4 = 0$.

## Solution

For an Euler equation $x^2y'' + 5xy' + 4y = 0$, the substitution $x = e^z$ (with $D = d/dz$) gives
$$D(D-1)y + 5Dy + 4y = (D^2 + 4D + 4)y = (D+2)^2y = 0.$$
Thus $y = (C_1 + C_2z)e^{-2z}$, and since $z = \ln x$,
$$y = \frac{C_1 + C_2\ln x}{x^2}.$$
