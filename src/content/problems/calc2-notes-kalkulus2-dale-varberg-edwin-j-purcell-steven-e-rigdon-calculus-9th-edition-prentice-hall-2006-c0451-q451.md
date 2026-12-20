---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q451"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 28
question_label: "9.6 Exercise 28"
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

$$(x+3) - 2(x+3)^2 + 3(x+3)^3 - 4(x+3)^4 + \cdots$$

## Hint

Apply the Absolute Ratio Test, find the radius, then test both endpoints separately.

## Solution

The $n$th term is $u_n = (-1)^{n+1} n (x+3)^n$. The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{(n+1)(x+3)^{n+1}}{n(x+3)^n}\right| = |x+3|,$$
so $R = 1$ centered at $-3$, and the series converges for $-4 < x < -2$.

At the endpoints $x = -4$ and $x = -2$ the terms have absolute value $n$, which does not tend to $0$, so both endpoint series diverge. The convergence set is $\boxed{(-4, -2)}$.
