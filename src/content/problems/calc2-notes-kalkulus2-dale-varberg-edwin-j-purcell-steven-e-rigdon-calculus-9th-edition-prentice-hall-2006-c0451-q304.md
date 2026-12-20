---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q304"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 28
question_label: "9.3 Exercise 28"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q304.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the series given in Problems 27-32, determine how large $n$ must be so that using the $n$th partial sum to approximate the series gives an error of no more than $0.0002$.

28. $\sum_{k=1}^{\infty}\dfrac{1}{k^3}$

## Hint

Require $\int_n^{\infty} x^{-3}\,dx \le 0.0002$.

## Solution

The error bound is

$$E_n < \int_n^{\infty}\frac{dx}{x^3} = \frac{1}{2n^2}.$$

We need $\dfrac{1}{2n^2} \le 0.0002 = \dfrac{1}{5000}$, i.e. $n^2 \ge 2500$, so $n \ge 50$. Thus $n = 50$ suffices.
