---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q247"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 21
question_label: "9.2 Exercise 21"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q247.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

21. Evaluate $\displaystyle\sum_{k=0}^{\infty} r(1-r)^{k}$, $0 < r < 2$.

## Hint

This is geometric with ratio $1-r$. Check when $|1-r| < 1$.

## Solution

For fixed $r$ the series is geometric with first term $r$ and ratio $1-r$. The condition $0 < r < 2$ is exactly $-1 < 1-r < 1$, that is $|1-r| < 1$, so the series converges and

$$\sum_{k=0}^{\infty} r(1-r)^{k} = \frac{r}{1-(1-r)} = \frac{r}{r} = 1.$$

The sum is $1$.
