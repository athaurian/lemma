---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q300"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 24
question_label: "9.3 Exercise 24"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q300.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 23-26, estimate the error that is made by approximating the sum of the given series by the sum of the first five terms (see Example 5).

24. $\sum_{k=1}^{\infty}\dfrac{1}{k\sqrt{k}}$

## Hint

Write $1/(k\sqrt{k}) = k^{-3/2}$ and integrate $x^{-3/2}$.

## Solution

With $f(x) = x^{-3/2}$, decreasing and positive on $[1, \infty)$,

$$E_5 < \int_5^{\infty}x^{-3/2}\,dx = \left[-2x^{-1/2}\right]_5^{\infty} = \frac{2}{\sqrt{5}}.$$

Numerically, $E_5 \lesssim \dfrac{2}{\sqrt{5}} \approx 0.8944$.
