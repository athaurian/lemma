---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q328
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q328.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

28. Apply the Improved Euler Method to the equation $y' = y$, $y(0) = 1$, with $h = 0.2$, $0.1$, $0.05$, $0.01$, $0.005$ to approximate the solution on the interval $[0,1]$. (Note that the exact solution is $y = e^x$, so $y(1) = e$.) Compute the error in approximating $y(1)$ (see Example 3 and the subsequent discussion) and fill in the following table. For the Improved Euler Method, is the error proportional to $h$, $h^2$, or some other power of $h$?

| $h$ | Error from Euler's Method | Error from Improved Euler Method |
| --- | --- | --- |
| 0.2 | 0.229962 | 0.015574 |
| 0.1 | 0.124540 | |
| 0.05 | 0.064984 | 0.001091 |
| 0.01 | 0.013468 | 0.000045 |
| 0.005 | 0.006765 | |

## Hint

For $y' = y$ one Euler step multiplies $y$ by $1+h$, and one Improved Euler step multiplies it by $1+h+\frac{h^2}{2}$. With $N = 1/h$ steps, compare $\left(1+h\right)^{1/h}$ and $\left(1+h+\frac{h^2}{2}\right)^{1/h}$ with $e$.

## Solution

For $y' = y$ and $y(0) = 1$, Euler's step is $y_{n+1} = y_n + h y_n = (1+h)y_n$, so after $N = 1/h$ steps $y_N = (1+h)^{1/h}$. The Improved Euler step uses $\hat{y}_n = (1+h)y_n$ and then
$$y_{n+1} = y_n+\frac{h}{2}\left[y_n+(1+h)y_n\right] = \left(1+h+\frac{h^2}{2}\right)y_n,$$
so $y_N = \left(1+h+\frac{h^2}{2}\right)^{1/h}$.

The exact value is $y(1) = e \approx 2.718282$. The errors $|e-y_N|$ are:

| $h$ | Error from Euler's Method | Error from Improved Euler Method |
| --- | --- | --- |
| 0.2 | 0.229962 | 0.015574 |
| 0.1 | 0.124539 | 0.004201 |
| 0.05 | 0.064984 | 0.001091 |
| 0.01 | 0.013468 | 0.000045 |
| 0.005 | 0.006765 | 0.000011 |

The $h = 0.1$ Euler entry is printed as $0.124540$ in the book, a slightly different rounding of $0.1245394$.

For the Improved Euler Method, halving $h$ divides the error by about $4$: $0.015574 \to 0.004201$ for $h = 0.2 \to 0.1$, and $0.004201 \to 0.001091$ for $h = 0.1 \to 0.05$. Reducing $h$ from $0.05$ to $0.01$ divides it by about $25$. This shows that the error is proportional to $\boxed{h^2}$. For Euler's Method, halving $h$ only halves the error, which means its error is proportional to $h$.
