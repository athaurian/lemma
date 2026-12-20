---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q435"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 12
question_label: "9.6 Exercise 12"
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

$$1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \frac{x^8}{8!} - \frac{x^{10}}{10!} + \cdots$$

## Hint

Write the $n$th term, apply the Absolute Ratio Test, then test both endpoints separately.

## Solution

The $n$th term is $u_n = (-1)^n \frac{x^{2n}}{(2n)!}$ ($n \ge 0$). The ratio limit is
$$\rho = \lim_{n\to\infty}\left|\frac{x^{2n+2}/(2n+2)!}{x^{2n}/(2n)!}\right| = \lim_{n\to\infty}\frac{|x|^2}{(2n+1)(2n+2)} = 0$$
for every $x$. Hence $R = \infty$ and the convergence set is $\boxed{(-\infty, \infty)}$.
