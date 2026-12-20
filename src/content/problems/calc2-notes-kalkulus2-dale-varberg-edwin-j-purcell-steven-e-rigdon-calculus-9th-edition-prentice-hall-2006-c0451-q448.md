---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q448"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 25
question_label: "9.6 Exercise 25"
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

$$1 + \frac{x+1}{2} + \frac{(x+1)^2}{2^2} + \frac{(x+1)^3}{2^3} + \cdots$$

## Hint

Apply the Absolute Ratio Test, find the radius, then test both endpoints separately.

## Solution

This is the geometric series $\sum_{n=0}^{\infty}\left(\frac{x+1}{2}\right)^n$. It converges exactly when $\left|\frac{x+1}{2}\right| < 1$, that is $|x+1| < 2$, so $R = 2$ centered at $-1$.

Endpoints: at $x = 1$ the series is $\sum 1$, and at $x = -3$ it is $\sum (-1)^n$. In both cases the terms do not tend to $0$, so both diverge. The convergence set is $\boxed{(-3, 1)}$.
