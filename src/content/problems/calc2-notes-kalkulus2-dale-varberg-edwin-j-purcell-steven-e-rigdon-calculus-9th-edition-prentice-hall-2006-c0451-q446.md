---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q446"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 23
question_label: "9.6 Exercise 23"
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

$$\frac{x-1}{1} + \frac{(x-1)^2}{2} + \frac{(x-1)^3}{3} + \frac{(x-1)^4}{4} + \cdots$$

## Hint

Write the $n$th term, apply the Absolute Ratio Test, then test both endpoints separately.

## Solution

Let $t = x - 1$. The series is $\sum_{n=1}^{\infty} \frac{t^n}{n}$. The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{t^{n+1}/(n+1)}{t^n/n}\right| = |t| = |x-1|,$$
so $R = 1$ centered at $1$, and the series converges for $0 < x < 2$.

Endpoints: at $x = 2$ ($t = 1$) it is the harmonic series, which diverges. At $x = 0$ ($t = -1$) it is the alternating harmonic series, which converges. The convergence set is $\boxed{(0, 2]}$.
