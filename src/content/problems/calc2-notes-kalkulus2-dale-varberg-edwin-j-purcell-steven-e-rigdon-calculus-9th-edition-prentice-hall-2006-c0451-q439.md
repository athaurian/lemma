---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q439"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 16
question_label: "9.6 Exercise 16"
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

$$1 + x + \frac{x^2}{\sqrt2} + \frac{x^3}{\sqrt3} + \frac{x^4}{\sqrt4} + \frac{x^5}{\sqrt5} + \cdots$$

## Hint

Write the $n$th term, apply the Absolute Ratio Test, then test both endpoints separately.

## Solution

For $n \ge 1$ the $n$th term is $u_n = \frac{x^n}{\sqrt n}$, plus the constant $1$. The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{x^{n+1}/\sqrt{n+1}}{x^n/\sqrt n}\right| = |x|\lim_{n\to\infty}\sqrt{\frac{n}{n+1}} = |x|,$$
so $R = 1$.

Endpoints: at $x = 1$ the series is $1 + \sum \frac{1}{\sqrt n}$, which diverges ($p = \frac12 \le 1$). At $x = -1$ it is $1 + \sum \frac{(-1)^n}{\sqrt n}$, which converges by the Alternating Series Test. The convergence set is $\boxed{[-1, 1)}$.
