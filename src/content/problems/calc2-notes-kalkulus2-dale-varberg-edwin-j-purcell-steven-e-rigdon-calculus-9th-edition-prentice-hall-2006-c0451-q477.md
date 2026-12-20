---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q477"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 12
question_label: "9.7 Exercise 12"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q477.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 496)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that any positive number $M$ can be represented by $(1+x)/(1-x)$, where $x$ lies within the interval of convergence of the series of Problem 11. Hence conclude that the natural logarithm of any positive number can be found by means of this series. Find $\ln 8$ this way to three decimal places.

## Hint

Solve $M = (1+x)/(1-x)$ for $x$, then use Problem 11.

## Solution

Given $M > 0$, solve $M = \frac{1+x}{1-x}$ for $x$:
$$M(1-x) = 1+x \implies M - 1 = x(M+1) \implies x = \frac{M-1}{M+1}.$$
Since $M > 0$, we have $|x| = \left|\frac{M-1}{M+1}\right| < 1$, so $x$ lies inside the interval of convergence $(-1, 1)$ of Problem 11. Therefore
$$\ln M = \ln\frac{1+x}{1-x} = 2\left(x + \frac{x^3}{3} + \frac{x^5}{5} + \cdots\right),$$
so the logarithm of any positive number is computed by this series.

For $M = 8$: $x = \frac{8-1}{8+1} = \frac79$, and
$$\ln 8 = 2\sum_{k=0}^{\infty} \frac{(7/9)^{2k+1}}{2k+1} \approx \boxed{2.079}.$$
(This matches $\ln 8 = 3\ln 2 \approx 2.07944$.)
