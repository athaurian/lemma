---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q432"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 9
question_label: "9.6 Exercise 9"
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

In Problems 9-28, find the convergence set for the given power series. Hint: First find a formula for the nth term; then use the Absolute Ratio Test.

$$\frac{x}{1\cdot 2} - \frac{x^2}{2\cdot 3} + \frac{x^3}{3\cdot 4} - \frac{x^4}{4\cdot 5} + \frac{x^5}{5\cdot 6} - \cdots$$

## Hint

Write the $n$th term, apply the Absolute Ratio Test, then test both endpoints separately.

## Solution

The $n$th term is $u_n = (-1)^{n+1}\frac{x^n}{n(n+1)}$. The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{u_{n+1}}{u_n}\right| = \lim_{n\to\infty}|x|\,\frac{n(n+1)}{(n+1)(n+2)} = |x|,$$
so the radius is $R = 1$.

Endpoints: at $x = 1$ the series is $\sum \frac{(-1)^{n+1}}{n(n+1)}$, which converges absolutely since $\frac{1}{n(n+1)} < \frac{1}{n^2}$. At $x = -1$ the series is $-\sum \frac{1}{n(n+1)}$, which also converges. The convergence set is $\boxed{[-1, 1]}$.
