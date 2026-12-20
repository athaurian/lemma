---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q349
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 53
question_label: '53'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q349.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

Suppose that every customer order taken by the XYZ Company requires exactly 5 hours of labor for handling the paperwork, this length of time is fixed and does not vary from lot to lot. The total number of hours $y$ required to manufacture and sell a lot of size $x$ would then be

$$y = (\text{number of hours to produce a lot of size } x) + 5$$

Some data on XYZ's bookcases are given in the following table.

| Order | Lot Size $x$ | Total Labor Hours $y$ |
| ----- | ------------ | --------------------- |
| 1     | 11           | 38                    |
| 2     | 16           | 52                    |
| 3     | 8            | 29                    |
| 4     | 7            | 25                    |
| 5     | 10           | 38                    |

(a) From the description of the problem, the least-squares line should have 5 as its $y$-intercept. Find a formula for the value of the slope $b$ that minimizes the sum of squares

$$S = \sum_{i=1}^{n}\left[y_i - (5 + bx_i)\right]^{2}$$

(b) Use this formula to estimate the slope $b$.

(c) Use your least-squares line to predict the total number of labor hours to produce a lot consisting of 15 bookcases.

## Hint

Differentiate $S$ with respect to $b$ and solve.

## Solution

(a)

$$S(b) = \sum_{i=1}^{n}\left[y_i - 5 - bx_i\right]^{2}, \qquad S'(b) = -2\sum_{i=1}^{n}x_i\left[y_i - 5 - bx_i\right] = 0.$$

Solving,

$$\boxed{b = \frac{\sum_{i=1}^{n} x_i(y_i - 5)}{\sum_{i=1}^{n} x_i^{2}}}.$$

Since $S''(b) = 2\sum x_i^{2} > 0$, this gives the minimum.

(b) Here $y_i - 5 = 33, 47, 24, 20, 33$, so

$$\sum x_i(y_i - 5) = 11\cdot 33 + 16\cdot 47 + 8\cdot 24 + 7\cdot 20 + 10\cdot 33 = 1777,$$

$$\sum x_i^{2} = 121 + 256 + 64 + 49 + 100 = 590,$$

$$b = \frac{1777}{590} \approx 3.012.$$

(c) The least-squares line is $y = 5 + 3.012x$, so for $x = 15$:

$$y \approx 5 + 45.18 = \boxed{50.2\ \text{hours}}.$$
