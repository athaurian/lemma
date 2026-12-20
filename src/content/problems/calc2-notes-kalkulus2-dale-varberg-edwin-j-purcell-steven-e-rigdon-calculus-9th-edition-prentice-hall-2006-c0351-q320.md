---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q320
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q320.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

20. Repeat parts (a) through (c) of Problem 19 for the differential equation $y' = \sqrt{x+1}$, $y(0) = 0$.

## Hint

Each part is a left end point Riemann sum: $y_{n+1} = y_n + h\,\sqrt{x_n+1}$ with $h = 0.1$.

## Solution

(a) One interval from $0$ to $0.1$:
$$y(0.1) \approx 0.1\sqrt{1} = 0.1.$$

(b) Two intervals from $0$ to $0.2$:
$$y(0.2) \approx 0.1\left[\sqrt{1}+\sqrt{1.1}\right] \approx 0.2049.$$

(c) Ten intervals up to $x_{10} = 1$:
$$y(1) \approx 0.1\sum_{k=0}^{9}\sqrt{1+0.1k} \approx 1.1981.$$
For comparison, the exact value is $\int_0^1\sqrt{x+1}\,dx = \frac{2}{3}\left(2\sqrt{2}-1\right) \approx 1.2190$.

As in Problem 19, this is Euler's Method for $y' = \sqrt{x+1}$, which coincides with the left end point Riemann sum for the integral.
