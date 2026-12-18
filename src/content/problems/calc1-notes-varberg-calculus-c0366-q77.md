---
id: "calc1-notes-varberg-calculus-c0366-q77"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 39
question_label: "6.7 Exercise 39"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q77.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
references:
  - kind: problem
    id: calc1-notes-varberg-calculus-c0366-q75
has_diagram: false
has_illegible: false
---

## Problem

The variance of a continuous random variable, denoted $V(X)$ or $\sigma^2$, is defined to be $V(X) = E[(X-\mu)^2]$, where $\mu$ is the expected value, or mean, of the random variable $X$. Find the variance of the random variable in Problem 37.

## Hint

Expand $E[(X-\mu)^2]$ and use the values from Problem 37: $\mu = 2$, $E(X^2) = 32/7$.

## Solution

From Problem 37, $\mu = E(X) = 2$ and $E(X^2) = 32/7$. Expanding,
$$V(X) = E[(X-2)^2] = E(X^2) - 4E(X) + 4 = \frac{32}{7} - 8 + 4 = \boxed{\frac{4}{7}}.$$
