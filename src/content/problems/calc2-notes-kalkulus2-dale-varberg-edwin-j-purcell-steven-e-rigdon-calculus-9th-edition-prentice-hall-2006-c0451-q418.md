---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q418"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 45
question_label: "9.5 Exercise 45"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q418.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 488)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Note that
$$1 - \frac12 + \frac13 - \frac14 + \cdots - \frac{1}{2n} = 1 + \frac12 + \frac13 + \cdots + \frac{1}{2n} - \left(1 + \frac12 + \frac13 + \cdots + \frac{1}{n}\right) = \frac{1}{n+1} + \frac{1}{n+2} + \cdots + \frac{1}{2n}.$$
Recognize the latter expression as a Riemann sum and use it to find the sum of the alternating harmonic series.

## Hint

The expression is a Riemann sum for $1/(1+x)$ on $[0,1]$.

## Solution

The even partial sums of the alternating harmonic series equal
$$S_{2n} = \frac{1}{n+1} + \frac{1}{n+2} + \cdots + \frac{1}{2n} = \frac{1}{n}\sum_{k=1}^{n} \frac{1}{1 + k/n}.$$
This is a right Riemann sum for $f(x) = \frac{1}{1+x}$ on $[0, 1]$, so
$$\lim_{n\to\infty} S_{2n} = \int_0^1 \frac{dx}{1+x} = \ln 2.$$
The odd partial sums are $S_{2n+1} = S_{2n} + \frac{1}{2n+1}$, so they have the same limit. Hence the alternating harmonic series sums to $\boxed{\ln 2}$.

A numerical check: $\frac1n\sum_{k=1}^n \frac{1}{1+k/n}$ for $n = 10^5$ is $0.69315\ldots$, matching $\ln 2 \approx 0.693147$.
