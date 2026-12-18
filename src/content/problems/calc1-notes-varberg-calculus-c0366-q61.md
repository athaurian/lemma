---
id: "calc1-notes-varberg-calculus-c0366-q61"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 23
question_label: "6.7 Exercise 23"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q61.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the value of $k$ that makes $f(x) = kx(5-x)$, $0 \le x \le 5$, a valid PDF. Hint: The PDF must integrate to 1.

## Hint

Require $k\int_0^5 x(5-x)\,dx = 1$.

## Solution

The PDF must integrate to $1$:
$$1 = k\int_0^5 (5x - x^2)\,dx = k\left[\frac{5x^2}{2} - \frac{x^3}{3}\right]_0^5 = k\left(\frac{125}{2} - \frac{125}{3}\right) = k\cdot\frac{125}{6}.$$
Hence $k = \boxed{\frac{6}{125}}$.
