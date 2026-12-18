---
id: "calc1-notes-varberg-calculus-c0366-q76"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 38
question_label: "6.7 Exercise 38"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q76.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A continuous random variable $X$ has PDF $f(x) = \frac{3}{256}x(8-x)$, $0 \le x \le 8$. Find $E(X^2)$ and $E(X^3)$.

## Hint

$E(X^k) = \int_0^8 x^k f(x)dx$.

## Solution

The distribution is symmetric about $x = 4$, so $E(X) = 4$. For the higher moments,
$$
E(X^2) = \frac{3}{256}\int_0^8 x^3(8-x)\,dx = \boxed{\frac{96}{5}}, \qquad
E(X^3) = \frac{3}{256}\int_0^8 x^4(8-x)\,dx = \boxed{\frac{512}{5}}.
$$
