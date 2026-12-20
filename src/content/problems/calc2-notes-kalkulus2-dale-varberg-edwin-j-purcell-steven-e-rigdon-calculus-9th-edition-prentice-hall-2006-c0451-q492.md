---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q492"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 27
question_label: "9.7 Exercise 27"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q492.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 497)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the sum of $\sum_{n=1}^{\infty} n x^n$.

## Hint

Differentiate the geometric series one or two times.

## Solution

For $|x| < 1$, start from $\sum_{n=0}^{\infty} x^n = \frac{1}{1-x}$ and differentiate:
$$\sum_{n=1}^{\infty} n x^{n-1} = \frac{1}{(1-x)^2}.$$
Multiplying by $x$,
$$\sum_{n=1}^{\infty} n x^n = \boxed{\frac{x}{(1-x)^2}}, \qquad |x| < 1.$$
