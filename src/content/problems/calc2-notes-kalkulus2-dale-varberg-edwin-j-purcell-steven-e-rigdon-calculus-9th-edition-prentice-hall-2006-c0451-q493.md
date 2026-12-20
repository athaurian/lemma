---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q493"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 28
question_label: "9.7 Exercise 28"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q493.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 497)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the sum of $\sum_{n=1}^{\infty} n(n+1)x^n$.

## Hint

Differentiate the geometric series one or two times.

## Solution

Differentiate $\sum_{n=0}^{\infty} x^n = \frac{1}{1-x}$ twice:
$$\sum_{n=2}^{\infty} n(n-1)x^{n-2} = \frac{2}{(1-x)^3}.$$
Reindexing, $\sum_{n=0}^{\infty}(n+1)(n+2)x^n = \frac{2}{(1-x)^3}$, and multiplying by $x$,
$$\sum_{n=1}^{\infty} n(n+1)x^n = \boxed{\frac{2x}{(1-x)^3}}, \qquad |x| < 1.$$
