---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q173"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 7
question_label: "4.6 Exercise 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q173.py"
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

$$\int_1^3 \frac{1}{1+x^2}\,dx$$

## Hint

With $n = 4$ the step on $[1,3]$ is $h = 0.5$. The midpoint sum uses $f$ at the center of each subinterval.

## Solution

The step on $[1,3]$ is $h = \frac{2}{n}$. Computing the five sums for each $n$:

| $n$ | LRS | RRS | MRS | Trap | Parabolic |
| --- | --- | --- | --- | --- | --- |
| $4$ | $0.572812$ | $0.372812$ | $0.459067$ | $0.472812$ | $0.463749$ |
| $8$ | $0.515939$ | $0.415939$ | $0.462502$ | $0.465939$ | $0.463649$ |
| $16$ | $0.489221$ | $0.439221$ | $0.463361$ | $0.464221$ | $0.463648$ |

All five columns converge to about $0.4636$ (the exact value is $\arctan 3 - \pi/4$). The Parabolic Rule is already accurate to six decimals at $n = 8$.
