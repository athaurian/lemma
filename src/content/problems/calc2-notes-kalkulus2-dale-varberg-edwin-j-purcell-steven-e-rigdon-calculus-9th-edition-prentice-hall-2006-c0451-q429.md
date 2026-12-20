---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q429"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 6
question_label: "9.6 Exercise 6"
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

$$\sum_{n=1}^{\infty} (-1)^n \frac{x^n}{n}$$

## Hint

Apply the Absolute Ratio Test, find the radius, then test both endpoints separately.

## Solution

The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{x^{n+1}/(n+1)}{x^n/n}\right| = |x|,$$
so the radius is $R = 1$.

Endpoints: at $x = 1$ the series is $\sum \frac{(-1)^n}{n}$, the alternating harmonic series, which converges. At $x = -1$ it is $\sum \frac{(-1)^n(-1)^n}{n} = \sum \frac{1}{n}$, which diverges. The convergence set is $\boxed{(-1, 1]}$.
