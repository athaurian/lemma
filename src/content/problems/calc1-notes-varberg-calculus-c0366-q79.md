---
id: "calc1-notes-varberg-calculus-c0366-q79"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 41
question_label: "6.7 Exercise 41"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q79.py"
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

Show that the variance of a random variable is equal to $E(X^2) - \mu^2$ and use this result to find the variance of the random variable in Problem 37.

## Hint

Expand the square inside $E[(X-\mu)^2]$ and use linearity of expectation.

## Solution

Since $\mu = E(X)$ is a constant,
$$V(X) = E[(X-\mu)^2] = E(X^2 - 2\mu X + \mu^2) = E(X^2) - 2\mu E(X) + \mu^2 = E(X^2) - 2\mu^2 + \mu^2 = E(X^2) - \mu^2.$$
For the random variable of Problem 37, $\mu = 2$ and $E(X^2) = 32/7$, so
$$V(X) = \frac{32}{7} - 4 = \boxed{\frac{4}{7}}.$$
