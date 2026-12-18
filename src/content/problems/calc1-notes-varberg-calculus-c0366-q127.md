---
id: "calc1-notes-varberg-calculus-c0366-q127"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 25
question_label: "6.8 Sample Test 25"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q127.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A random variable $X$ has CDF
$$F(x) = \begin{cases} 0, & \text{if } x < 0 \\ 1-\frac{(6-x)^2}{36}, & \text{if } 0 \le x \le 6 \\ 1, & \text{if } x > 6 \end{cases}$$

(a) Find $P(X \le 3)$.

(b) Find the PDF $f(x)$.

(c) Find $E(X)$.

## Hint

$P(X \le 3) = F(3)$, $f = F'$, and $E(X) = \int_0^6 xf(x)dx$.

## Solution

(a) $P(X \le 3) = F(3) = 1-\frac{9}{36} = \boxed{\frac{3}{4}}$.

(b) For $0 < x < 6$,
$$f(x) = F'(x) = \frac{2(6-x)}{36} = \boxed{\frac{6-x}{18}},$$
and $f(x) = 0$ otherwise.

(c)
$$E(X) = \int_0^6 x\cdot\frac{6-x}{18}\,dx = \frac{1}{18}\left[3x^2-\frac{x^3}{3}\right]_0^6 = \frac{108-72}{18} = \boxed{2}.$$
