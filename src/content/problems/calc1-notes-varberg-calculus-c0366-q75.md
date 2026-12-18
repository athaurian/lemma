---
id: "calc1-notes-varberg-calculus-c0366-q75"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 37
question_label: "6.7 Exercise 37"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q75.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The expected value of a function $g(X)$ of a continuous random variable $X$ having PDF $f(x)$ is defined to be $E[g(X)] = \int_A^B g(x)f(x)\,dx$. If the PDF of $X$ is $f(x) = \frac{15}{512}x^2(4-x)^2$, $0 \le x \le 4$, find $E(X)$ and $E(X^2)$.

## Hint

$E(X) = \int_0^4 x f(x)dx$ and $E(X^2) = \int_0^4 x^2 f(x)dx$.

## Solution

Using $g(x) = x$ and $g(x) = x^2$,
$$
E(X) = \frac{15}{512}\int_0^4 x^3(4-x)^2\,dx = \boxed{2}, \qquad
E(X^2) = \frac{15}{512}\int_0^4 x^4(4-x)^2\,dx = \boxed{\frac{32}{7}}.
$$
Indeed the distribution is symmetric about $x = 2$, so $E(X) = 2$ without integration.
