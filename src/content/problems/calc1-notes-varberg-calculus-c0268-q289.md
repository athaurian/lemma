---
id: "calc1-notes-varberg-calculus-c0268-q289"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q289.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
---

## Problem

Use symmetry to help you evaluate the given integral.

$$\int_{-1/\sqrt[3]{\pi}}^{1/\sqrt[3]{\pi}} x^2\cos\left(x^3\right)dx$$

## Hint

The integrand is even, so the integral is twice the integral over $\left[0,1/\sqrt[3]{\pi}\right]$, and $u = x^3$ works nicely.

## Solution

The integrand is even, so

$$\int_{-a}^{a}x^2\cos\left(x^3\right)dx = 2\int_0^a x^2\cos\left(x^3\right)dx$$

with $a = 1/\sqrt[3]{\pi}$. With $u = x^3$, $du = 3x^2dx$:

$$2\cdot\frac13\int_0^{1/\pi}\cos u\,du = \boxed{\frac23\sin\frac{1}{\pi}}.$$
