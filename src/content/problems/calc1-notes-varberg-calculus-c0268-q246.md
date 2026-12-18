---
id: "calc1-notes-varberg-calculus-c0268-q246"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 77
question_label: "77"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

Explain why $\frac{1}{n^3}\sum_{i=1}^{n} i^2$ should be a good approximation to $\int_0^1 x^2\,dx$ for large $n$. Now calculate the summation expression for $n = 10$, and evaluate the integral by the Second Fundamental Theorem of Calculus. Compare their values.

## Hint

Write the sum as $\frac1n\sum_{i=1}^{n}\left(\frac{i}{n}\right)^2$, a right-endpoint Riemann sum for $x^2$ on $[0,1]$.

## Solution

$$\frac{1}{n^3}\sum_{i=1}^{n} i^2 = \frac1n\sum_{i=1}^{n}\left(\frac{i}{n}\right)^2,$$

which is exactly a right-endpoint Riemann sum for $x^2$ on $[0,1]$ with $\Delta x = \frac1n$, so it converges to the integral.

For $n = 10$: $\frac{1}{1000}\cdot 385 = \boxed{0.385}$.

By the Second Fundamental Theorem, $\int_0^1 x^2dx = \boxed{\frac13} \approx 0.3333$.

The two differ by about $\boxed{0.0517}$, and the difference shrinks as $n$ grows.

## Rubric Notes

Official answer key: the sum is a Riemann sum for the integral, $0.385$ for $n=10$ against $\frac13$.
