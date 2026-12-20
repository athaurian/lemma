---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q278"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 2
question_label: "9.3 Exercise 2"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q278.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Integral Test to determine the convergence or divergence of each of the following series.

$\sum_{k=1}^{\infty}\dfrac{3}{2k-3}$

## Hint

Use $f(x) = 3/(2x-3)$ on $[2, \infty)$ and evaluate the improper integral.

## Solution

Take $f(x) = \dfrac{3}{2x-3}$, continuous, positive, and decreasing for $x \ge 2$, with $f(k) = 3/(2k-3)$. Then

$$\int_2^{\infty}\frac{3\,dx}{2x-3} = \lim_{A\to\infty}\frac{3}{2}\left[\ln(2x-3)\right]_2^A = \lim_{A\to\infty}\frac{3}{2}\ln\frac{2A-3}{1} = \infty.$$

The integral diverges, so the series **diverges**.
