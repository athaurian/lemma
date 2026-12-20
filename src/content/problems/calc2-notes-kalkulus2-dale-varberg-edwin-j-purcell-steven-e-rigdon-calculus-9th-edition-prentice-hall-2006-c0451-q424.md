---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q424"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 1
question_label: "9.6 Exercise 1"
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

$$\sum_{n=1}^{\infty} \frac{x^n}{(n-1)!}$$

## Hint

Apply the Absolute Ratio Test, find the radius, then test both endpoints separately.

## Solution

Apply the Absolute Ratio Test with $u_n = \frac{x^n}{(n-1)!}$:
$$\rho = \lim_{n\to\infty}\left|\frac{u_{n+1}}{u_n}\right| = \lim_{n\to\infty}\left|\frac{x^{n+1}}{n!}\cdot\frac{(n-1)!}{x^n}\right| = \lim_{n\to\infty}\frac{|x|}{n} = 0.$$
Since $\rho = 0 < 1$ for every $x$, the radius is $R = \infty$ and the convergence set is $\boxed{(-\infty, \infty)}$.
