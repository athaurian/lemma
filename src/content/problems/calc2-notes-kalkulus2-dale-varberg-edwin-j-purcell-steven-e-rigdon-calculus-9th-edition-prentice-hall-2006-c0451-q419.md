---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q419"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 46
question_label: "9.5 Exercise 46"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q419.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 488)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that it is possible for $\sum a_n$ and $\sum b_n$ both to diverge and yet for $\sum (a_n + b_n)$ to converge.

## Hint

Let one series be the harmonic series and the other its negative.

## Solution

Take $a_n = 1/n$ and $b_n = -1/n$. The harmonic series $\sum 1/n$ diverges, and so does $\sum (-1/n)$ (its partial sums tend to $-\infty$).

But $a_n + b_n = 0$ for every $n$, so

$$\sum_{n=1}^{N} (a_n + b_n) = 0 \quad\text{for all } N,$$

and therefore $\sum (a_n + b_n) = 0$ converges.

The point is that divergence is not preserved under addition: two divergent series can cancel each other.
