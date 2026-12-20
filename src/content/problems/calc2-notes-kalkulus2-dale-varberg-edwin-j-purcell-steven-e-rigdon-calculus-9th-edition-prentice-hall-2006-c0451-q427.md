---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q427"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 4
question_label: "9.6 Exercise 4"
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

In Problems 1-8, find the convergence set for the given power series.

$$\sum_{n=1}^{\infty} n x^n$$

## Hint

Apply the Absolute Ratio Test, find the radius, then test both endpoints separately.

## Solution

The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{(n+1)x^{n+1}}{n x^n}\right| = |x|\lim_{n\to\infty}\frac{n+1}{n} = |x|,$$
so the radius is $R = 1$ and the series converges for $|x| < 1$.

Endpoints: at $x = 1$ the terms are $n$, and at $x = -1$ they are $(-1)^n n$. In neither case do the terms tend to $0$, so both endpoint series diverge. The convergence set is $\boxed{(-1, 1)}$.
