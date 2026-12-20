---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q437"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 14
question_label: "9.6 Exercise 14"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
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

In Problems 9-28, find the convergence set for the given power series. Hint: First find a formula for the nth term; then use the Absolute Ratio Test.

$$x + 2^2 x^2 + 3^2 x^3 + 4^2 x^4 + \cdots$$

## Hint

Write the $n$th term, apply the Absolute Ratio Test, then test both endpoints separately.

## Solution

The $n$th term is $u_n = n^2 x^n$. The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{(n+1)^2 x^{n+1}}{n^2 x^n}\right| = |x|,$$
so $R = 1$. At $x = \pm 1$ the terms are $n^2$, which do not tend to $0$, so both endpoint series diverge. The convergence set is $\boxed{(-1, 1)}$.
