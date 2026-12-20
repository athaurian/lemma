---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q248"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 22
question_label: "9.2 Exercise 22"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q248.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

22. Evaluate $\displaystyle\sum_{k=0}^{\infty} (-1)^{k} x^{k}$, $-1 < x < 1$.

## Hint

Write the term as $(-x)^{k}$ and recognize a geometric series.

## Solution

Since $(-1)^k x^k = (-x)^k$, the series is geometric with ratio $-x$. The hypothesis $-1 < x < 1$ gives $|-x| < 1$, so it converges and

$$\sum_{k=0}^{\infty} (-1)^{k} x^{k} = \frac{1}{1-(-x)} = \frac{1}{1+x}.$$

The sum is $\dfrac{1}{1+x}$.
