---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q272"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 46
question_label: "9.2 Exercise 46"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

46. Show that it is possible for $\sum a_{n}$ and $\sum b_{n}$ both to diverge and yet for $\sum(a_{n} + b_{n})$ to converge.

## Hint

Try $a_n = 1$ and $b_n = -1$.

## Solution

Take $a_n = 1$ and $b_n = -1$ for all $n$. Then $\sum a_n = \sum 1$ diverges (the terms do not tend to $0$) and $\sum b_n = \sum(-1)$ diverges too. But $a_n + b_n = 0$, so

$$\sum(a_{n} + b_{n}) = \sum 0 = 0,$$

which converges. The same idea works with $a_n = \frac{1}{n}$ and $b_n = -\frac{1}{n}$.
