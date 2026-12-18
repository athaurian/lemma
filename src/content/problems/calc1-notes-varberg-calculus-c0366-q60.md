---
id: "calc1-notes-varberg-calculus-c0366-q60"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 22
question_label: "6.7 Exercise 22"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q60.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Without doing any integration, find the median of the random variable that has PDF
$$f(x) = \frac{15}{512}x^2(4-x)^2, \qquad 0 \le x \le 4.$$
Hint: Use symmetry.

## Hint

The factor $x^2(4-x)^2$ is unchanged when $x$ is replaced by $4-x$.

## Solution

The PDF satisfies $f(4-x) = f(x)$: replacing $x$ by $4-x$ swaps the two squared factors. Hence the distribution is symmetric about $x = 2$, so half the probability lies on each side of 2:
$$P(X \le 2) = \int_0^2 f(x)\,dx = \frac{1}{2}\int_0^4 f(x)\,dx = \frac{1}{2}.$$
The median is $x_0 = \boxed{2}$.
