---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q450"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 27
question_label: "9.6 Exercise 27"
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

$$\frac{x+5}{1\cdot 2} + \frac{(x+5)^2}{2\cdot 3} + \frac{(x+5)^3}{3\cdot 4} + \frac{(x+5)^4}{4\cdot 5} + \cdots$$

## Hint

Apply the Absolute Ratio Test, find the radius, then test both endpoints separately.

## Solution

Let $t = x + 5$. The $n$th term is $\frac{t^n}{n(n+1)}$. The ratio limit is
$$\rho = \lim_{n\to\infty}|t|\,\frac{n(n+1)}{(n+1)(n+2)} = |t| = |x+5|,$$
so $R = 1$ centered at $-5$, and the series converges for $-6 < x < -4$.

Endpoints: at $x = -4$ ($t = 1$) it is $\sum \frac{1}{n(n+1)}$, which converges (it telescopes to $1$). At $x = -6$ ($t = -1$) it is $\sum \frac{(-1)^n}{n(n+1)}$, which converges absolutely. The convergence set is $\boxed{[-6, -4]}$.
