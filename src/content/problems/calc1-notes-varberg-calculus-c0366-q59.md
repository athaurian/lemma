---
id: "calc1-notes-varberg-calculus-c0366-q59"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 21
question_label: "6.7 Exercise 21"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The median of a continuous random variable $X$ is a value $x_0$ such that $P(X \le x_0) = 0.5$. Find the median of a uniform random variable on the interval $[a, b]$.

## Hint

Solve $F(x_0) = \frac{x_0-a}{b-a} = 0.5$.

## Solution

The CDF of the uniform distribution is $F(x) = \frac{x-a}{b-a}$ on $[a,b]$. Setting $F(x_0) = 0.5$:
$$\frac{x_0-a}{b-a} = \frac{1}{2} \implies x_0 = a + \frac{b-a}{2} = \boxed{\frac{a+b}{2}}.$$
The median is the midpoint of the interval, as symmetry suggests.
