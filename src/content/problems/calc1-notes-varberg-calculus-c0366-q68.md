---
id: "calc1-notes-varberg-calculus-c0366-q68"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 30
question_label: "6.7 Exercise 30"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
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

Suppose that $X$ is a continuous random variable. Explain why $P(X = x) = 0$. Which of the following probabilities are the same? Explain.
$$P(a < X < b), \quad P(a \le X \le b), \quad P(a < X \le b), \quad P(a \le X < b)$$

## Hint

$P(X = x) = \int_x^x f(t)dt = 0$; adding or removing a single point cannot change a probability built from integrals.

## Solution

If $X$ has PDF $f$, then $P(X = x) = \int_x^x f(t)\,dt = \boxed{0}$: the probability of any single value is the area over an interval of zero width.

Consequently removing or adding the endpoints does not change the probability:
$$P(a \le X \le b) = \int_a^b f = P(a < X < b) = P(a < X \le b) = P(a \le X < b),$$
since each differs from the others only by the points $x = a$ and $x = b$, which have probability zero. All four probabilities are equal (for $a \le b$).
