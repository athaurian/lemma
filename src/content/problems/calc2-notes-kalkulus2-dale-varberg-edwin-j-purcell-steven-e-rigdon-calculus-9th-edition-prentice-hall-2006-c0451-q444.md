---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q444"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 21
question_label: "9.6 Exercise 21"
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

$$1 + 2x + \frac{2^2 x^2}{2!} + \frac{2^3 x^3}{3!} + \frac{2^4 x^4}{4!} + \cdots$$

## Hint

Write the $n$th term, apply the Absolute Ratio Test, then test both endpoints separately.

## Solution

The $n$th term is $u_n = \frac{2^n x^n}{n!}$. The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{2^{n+1}x^{n+1}/(n+1)!}{2^n x^n/n!}\right| = \lim_{n\to\infty}\frac{2|x|}{n+1} = 0$$
for every $x$. Hence $R = \infty$ and the convergence set is $\boxed{(-\infty, \infty)}$ (the series is $e^{2x}$).
