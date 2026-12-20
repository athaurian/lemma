---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q456"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 33
question_label: "9.6 Exercise 33"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q456.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 492)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the sum $S(x)$ of $\sum_{n=0}^{\infty} (x-3)^n$. What is the convergence set?

## Hint

This is a geometric series. Test the endpoints separately.

## Solution

This is a geometric series with first term $1$ and ratio $x - 3$. It converges exactly when $|x-3| < 1$, that is $2 < x < 4$, and then
$$S(x) = \frac{1}{1-(x-3)} = \boxed{\frac{1}{4-x}}.$$
At $x = 2$ and $x = 4$ the terms do not tend to $0$, so both endpoints diverge. The convergence set is $\boxed{(2, 4)}$.
