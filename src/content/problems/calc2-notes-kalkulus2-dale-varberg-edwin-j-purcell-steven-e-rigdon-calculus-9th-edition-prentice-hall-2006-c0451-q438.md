---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q438"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 15
question_label: "9.6 Exercise 15"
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

$$1 - x + \frac{x^2}{2} - \frac{x^3}{3} + \frac{x^4}{4} - \cdots$$

## Hint

Write the $n$th term, apply the Absolute Ratio Test, then test both endpoints separately.

## Solution

For $n \ge 1$ the $n$th term is $u_n = (-1)^n \frac{x^n}{n}$, plus the constant $1$. The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{x^{n+1}/(n+1)}{x^n/n}\right| = |x|,$$
so $R = 1$.

Endpoints: at $x = 1$ the series is $1 + \sum \frac{(-1)^n}{n}$, which converges by the Alternating Series Test. At $x = -1$ it is $1 + \sum \frac{1}{n}$, which diverges. The convergence set is $\boxed{(-1, 1]}$.
