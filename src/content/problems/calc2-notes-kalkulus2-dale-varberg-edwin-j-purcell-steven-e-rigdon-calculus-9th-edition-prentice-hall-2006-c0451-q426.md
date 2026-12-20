---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q426"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 3
question_label: "9.6 Exercise 3"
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

$$\sum_{n=1}^{\infty} \frac{x^n}{n^2}$$

## Hint

Apply the Absolute Ratio Test, find the radius, then test both endpoints separately.

## Solution

The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{x^{n+1}/(n+1)^2}{x^n/n^2}\right| = |x|\lim_{n\to\infty}\left(\frac{n}{n+1}\right)^2 = |x|,$$
so the radius is $R = 1$ and the series converges for $|x| < 1$.

Endpoints: at $x = 1$ it is $\sum \frac{1}{n^2}$, which converges ($p = 2 > 1$). At $x = -1$ it is $\sum \frac{(-1)^n}{n^2}$, which converges absolutely. The convergence set is $\boxed{[-1, 1]}$.
