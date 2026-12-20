---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q460"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 37
question_label: "9.6 Exercise 37"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 492)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $a_{n+3} = a_n$ and let $S(x) = \sum_{n=0}^{\infty} a_n x^n$. Show that the series converges for $|x| < 1$ and give a formula for $S(x)$.

## Hint

Use bounded coefficients and group the terms in blocks.

## Solution

The coefficients are periodic, so they are bounded: $|a_n| \le M$ for all $n$. For $|x| < 1$, comparison with the geometric series gives
$$\sum_{n=0}^{\infty}|a_n x^n| \le M\sum_{n=0}^{\infty}|x|^n = \frac{M}{1-|x|} < \infty,$$
so the series converges absolutely.

Grouping terms in blocks of three,
$$S(x) = (a_0 + a_1 x + a_2 x^2)\sum_{k=0}^{\infty} x^{3k} = \boxed{\frac{a_0 + a_1 x + a_2 x^2}{1 - x^3}}, \quad |x| < 1.$$
