---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q305"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 29
question_label: "9.3 Exercise 29"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q305.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the series given in Problems 27-32, determine how large $n$ must be so that using the $n$th partial sum to approximate the series gives an error of no more than $0.0002$.

29. $\sum_{k=1}^{\infty}\dfrac{1}{1+k^2}$

## Hint

Require $\int_n^{\infty} \frac{dx}{1+x^2} \le 0.0002$.

## Solution

The error bound is

$$E_n < \int_n^{\infty}\frac{dx}{1+x^2} = \frac{\pi}{2} - \tan^{-1}n.$$

We need $\tan^{-1}n \ge \dfrac{\pi}{2} - 0.0002$, i.e. $n \ge \tan\left(\dfrac{\pi}{2}-0.0002\right) = \cot(0.0002) \approx 5000$. So $n = 5000$ suffices.
