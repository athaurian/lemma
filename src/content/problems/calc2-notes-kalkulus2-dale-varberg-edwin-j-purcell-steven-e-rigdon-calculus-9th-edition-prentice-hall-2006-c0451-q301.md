---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q301"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 25
question_label: "9.3 Exercise 25"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q301.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 23-26, estimate the error that is made by approximating the sum of the given series by the sum of the first five terms (see Example 5).

25. $\sum_{k=1}^{\infty}\dfrac{1}{1+k^2}$

## Hint

Bound the tail by $\int_5^{\infty} \frac{dx}{1+x^2}$.

## Solution

With $f(x) = \dfrac{1}{1+x^2}$, positive and decreasing on $[1,\infty)$,

$$E_5 < \int_5^{\infty}\frac{dx}{1+x^2} = \left[\tan^{-1}x\right]_5^{\infty} = \frac{\pi}{2} - \tan^{-1}5.$$

Numerically, $E_5 \lesssim \dfrac{\pi}{2} - \tan^{-1}5 \approx 0.1974$.
