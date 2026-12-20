---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q313"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 12
question_label: "14.2 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q313.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C y\,dx + x\,dy; \quad C \text{ is the curve } y = x^2,\ 0 \le x \le 1.$$

## Hint

The integrand is an exact differential. Also $dy = 2x\,dx$.

## Solution

With $y = x^2$ and $dy = 2x\,dx$,
$$\int_C y\,dx + x\,dy = \int_0^1 (x^2 + 2x^2)\,dx = \int_0^1 3x^2\,dx = 1.$$
Shortcut: $y\,dx + x\,dy = d(xy)$, so the integral is $[xy]$ from $(0,0)$ to $(1,1)$, that is $1-0 = 1$.
