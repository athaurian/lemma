---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q176"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 10
question_label: "4.6 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q176.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-10, use the methods of (1) left Riemann sum, (2) right Riemann sum, (3) midpoint Riemann sum, (4) Trapezoidal Rule, (5) Parabolic Rule with $n = 4, 8, 16$. (Note that none of these can be evaluated using the Second Fundamental Theorem of Calculus with the techniques you have learned so far.) Present your approximations in a table like this:

| | LRS | RRS | MRS | Trap | Parabolic |
| --- | --- | --- | --- | --- | --- |
| $n = 4$ | | | | | |
| $n = 8$ | | | | | |
| $n = 16$ | | | | | |

$$\int_1^3 x\sqrt{x^3+1}\,dx$$

## Hint

With $n = 4$ the step is $h = 0.5$. The integrand increases, so LRS is the smallest and RRS the largest column.

## Solution

The step on $[1,3]$ is $h = \frac{2}{n}$. Computing the five sums for each $n$:

| $n$ | LRS | RRS | MRS | Trap | Parabolic |
| --- | --- | --- | --- | --- | --- |
| $4$ | $10.372565$ | $17.602712$ | $13.660114$ | $13.987639$ | $13.768731$ |
| $8$ | $12.016340$ | $15.631413$ | $13.742056$ | $13.823876$ | $13.769289$ |
| $16$ | $12.879198$ | $14.686734$ | $13.762515$ | $13.782966$ | $13.769329$ |

The values converge to about $13.7693$. The Parabolic column is stable to four decimals already at $n = 8$.
