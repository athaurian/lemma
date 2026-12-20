---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q175"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 9
question_label: "4.6 Exercise 9"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q175.py"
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

$$\int_0^2 \sqrt{x^2+1}\,dx$$

## Hint

With $n = 4$ the step on $[0,2]$ is $h = 0.5$. The integrand increases, so LRS is the smallest column.

## Solution

The step on $[0,2]$ is $h = \frac{2}{n}$. Computing the five sums for each $n$:

| $n$ | LRS | RRS | MRS | Trap | Parabolic |
| --- | --- | --- | --- | --- | --- |
| $4$ | $2.667512$ | $3.285546$ | $2.948561$ | $2.976529$ | $2.957956$ |
| $8$ | $2.808036$ | $3.117053$ | $2.955556$ | $2.962545$ | $2.957883$ |
| $16$ | $2.881796$ | $3.036305$ | $2.957303$ | $2.959050$ | $2.957886$ |

The values converge to about $2.9579$. The Parabolic Rule is already stable to six decimals at $n = 8$.
