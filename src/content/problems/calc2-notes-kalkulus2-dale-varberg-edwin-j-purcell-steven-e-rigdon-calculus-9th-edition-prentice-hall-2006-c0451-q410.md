---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q410"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 37
question_label: "9.5 Exercise 37"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 488)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Explain why a conditionally convergent series can be rearranged to converge to any given number.

## Hint

Use the divergence of the positive and negative parts, and the fact that the individual terms tend to zero.

## Solution

Let $\sum a_n$ be conditionally convergent and let $L$ be any real number. By Problem 34, the positive terms and the negative terms both form divergent series, and $a_n \to 0$.

Take positive terms until the partial sum first exceeds $L$, then negative terms until it first falls below $L$, then positive terms again, and so on. Each step needs only finitely many terms because both sign groups diverge, and it can be repeated forever. The partial sum at the end of every step differs from $L$ by at most the size of the last term added, and those sizes tend to $0$. Hence the rearranged partial sums converge to $L$.
