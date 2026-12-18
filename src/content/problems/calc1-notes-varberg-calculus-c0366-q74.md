---
id: "calc1-notes-varberg-calculus-c0366-q74"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 36
question_label: "6.7 Exercise 36"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q74.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose a random variable $Z$ has CDF
$$F(z) = \begin{cases} 0, & \text{if } z < 0 \\ \frac{z^2}{9}, & \text{if } 0 \le z \le 3 \\ 1, & \text{if } z > 3 \end{cases}$$
Find each of the following:

(a) $P(Z > 1)$

(b) $P(1 < Z < 2)$

(c) the PDF of $Z$

(d) $E(Z)$

## Hint

Use $P(Z > 1) = 1 - F(1)$, $P(1 < Z < 2) = F(2) - F(1)$, $f = F'$, and $E(Z) = \int_0^3 z f(z)dz$.

## Solution

(a) $P(Z > 1) = 1 - F(1) = 1 - \frac{1}{9} = \boxed{\frac{8}{9}}$.

(b) $P(1 < Z < 2) = F(2) - F(1) = \frac{4}{9} - \frac{1}{9} = \boxed{\frac{1}{3}}$.

(c) For $0 < z < 3$, $f(z) = F'(z) = \boxed{\frac{2z}{9}}$, and $f(z) = 0$ otherwise.

(d)
$$E(Z) = \int_0^3 z\cdot\frac{2z}{9}\,dz = \frac{2}{9}\cdot\frac{27}{3} = \boxed{2}.$$
