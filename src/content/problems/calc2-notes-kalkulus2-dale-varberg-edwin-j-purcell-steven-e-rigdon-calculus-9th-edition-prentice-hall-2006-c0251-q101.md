---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q101"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 73
question_label: "4.4 Exercise 73"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q101.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 252)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Explain why $(1/n^3)\sum_{i=1}^n i^2$ should be a good approximation to $\int_0^1 x^2\,dx$ for large $n$. Now calculate the summation expression for $n = 10$, and evaluate the integral by the Second Fundamental Theorem of Calculus. Compare their values.

## Hint

Write $\frac{1}{n^3}\sum i^2 = \sum \left(\frac in\right)^2 \frac1n$, a Riemann sum for $x^2$ on $[0,1]$.

## Solution

The sum is exactly a right Riemann sum for $x^2$ on $[0,1]$:
$$\frac{1}{n^3}\sum_{i=1}^n i^2 = \sum_{i=1}^n \left(\frac{i}{n}\right)^2 \frac1n,$$
with $\Delta x = \frac1n$ and $x_i = \frac in$. As $n \to \infty$ it converges to $\int_0^1 x^2\,dx$, which is why it is a good approximation for large $n$. (For continuous integrands the error shrinks like $1/n$.)

For $n = 10$:
$$\frac{1}{1000}\sum_{i=1}^{10} i^2 = \frac{385}{1000} = 0.385.$$
By the Second Fundamental Theorem,
$$\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac13 \approx 0.333.$$
The two values differ by about $0.052$ (roughly 15%), and the Riemann sum is an overestimate because $x^2$ is increasing (right endpoints give the largest sample values).
