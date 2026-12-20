---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q174"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 8
question_label: "4.6 Exercise 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q174.py"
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

$$\int_1^3 \frac{1}{x}\,dx$$

## Hint

With $n = 4$ the step is $h = 0.5$. Since $1/x$ decreases, LRS is the largest and RRS the smallest column.

## Solution

The step on $[1,3]$ is $h = \frac{2}{n}$. Computing the five sums for each $n$:

| $n$ | LRS | RRS | MRS | Trap | Parabolic |
| --- | --- | --- | --- | --- | --- |
| $4$ | $1.283333$ | $0.950000$ | $1.089755$ | $1.116667$ | $1.100000$ |
| $8$ | $1.186544$ | $1.019877$ | $1.096325$ | $1.103211$ | $1.098725$ |
| $16$ | $1.141434$ | $1.058101$ | $1.098035$ | $1.099768$ | $1.098620$ |

The columns converge to about $1.0986$ (the exact value is $\ln 3$). At $n = 16$ the Parabolic value is correct to five decimals.
