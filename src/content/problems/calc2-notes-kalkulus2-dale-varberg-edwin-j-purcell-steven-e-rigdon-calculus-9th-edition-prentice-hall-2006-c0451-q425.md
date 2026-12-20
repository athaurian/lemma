---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q425"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 2
question_label: "9.6 Exercise 2"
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

$$\sum_{n=1}^{\infty} \frac{x^n}{3^n}$$

## Hint

Apply the Absolute Ratio Test, find the radius, then test both endpoints separately.

## Solution

This is the geometric series $\sum_{n=1}^{\infty}\left(\frac{x}{3}\right)^n$. The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{x^{n+1}/3^{n+1}}{x^n/3^n}\right| = \frac{|x|}{3},$$
so the radius is $R = 3$ and the series converges for $|x| < 3$.

Endpoints: at $x = 3$ the series is $\sum 1$, which diverges. At $x = -3$ it is $\sum (-1)^n$, which diverges. The convergence set is $\boxed{(-3, 3)}$.
