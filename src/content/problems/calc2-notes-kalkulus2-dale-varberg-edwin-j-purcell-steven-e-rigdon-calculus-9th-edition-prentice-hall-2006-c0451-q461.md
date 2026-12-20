---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q461"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 38
question_label: "9.6 Exercise 38"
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

Follow the directions of Problem 37 for the case where $a_{n+p} = a_n$ for some fixed positive integer $p$.

## Hint

Use bounded coefficients and group the terms in blocks.

## Solution

The coefficients are periodic with period $p$, hence bounded by some $M$. For $|x| < 1$,
$$\sum_{n=0}^{\infty}|a_n x^n| \le M\sum_{n=0}^{\infty}|x|^n = \frac{M}{1-|x|} < \infty,$$
so the series converges absolutely.

Grouping in blocks of $p$,
$$S(x) = \left(\sum_{j=0}^{p-1} a_j x^j\right)\sum_{k=0}^{\infty} x^{pk} = \boxed{\frac{a_0 + a_1 x + \cdots + a_{p-1}x^{p-1}}{1 - x^p}}, \quad |x| < 1.$$
