---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q476"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 11
question_label: "9.7 Exercise 11"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 496)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Obtain the power series in $x$ for $\ln[(1+x)/(1-x)]$ and specify its radius of convergence. Hint:
$$\ln[(1+x)/(1-x)] = \ln(1+x) - \ln(1-x)$$

## Hint

Subtract the series for $\ln(1-x)$ from that for $\ln(1+x)$.

## Solution

Use the two standard series, both valid for $|x| < 1$:
$$\ln(1+x) = \sum_{n=1}^{\infty} (-1)^{n+1}\frac{x^n}{n}, \qquad \ln(1-x) = -\sum_{n=1}^{\infty} \frac{x^n}{n}.$$
Subtracting,
$$\ln\frac{1+x}{1-x} = \sum_{n=1}^{\infty} \left[(-1)^{n+1} + 1\right]\frac{x^n}{n} = \boxed{2\sum_{k=0}^{\infty} \frac{x^{2k+1}}{2k+1}} = 2\left(x + \frac{x^3}{3} + \frac{x^5}{5} + \cdots\right),$$
since the even powers cancel. The radius of convergence is $\boxed{R = 1}$, inherited from the two logarithmic series.
