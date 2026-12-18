---
id: "calc1-notes-varberg-calculus-c0329-q132"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 39
question_label: "6.4 Exercise 39"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q132.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Using the same axes, draw the graphs of $y = x^n$ on $[0,1]$ for $n = 1, 2, 4, 10$, and $100$. Find the length of each of these curves. Guess at the length when $n = 10{,}000$.

## Hint

$L(n) = \int_0^1\sqrt{1 + n^2x^{2n-2}}\,dx$; as $n$ grows the graph hugs the corner $(1,1)$, so $L \to 2$.

## Solution

Each graph passes through $(0,0)$ and $(1,1)$, bending more sharply toward the corner as $n$ grows. The length is
$$L(n) = \int_0^1\sqrt{1 + n^2x^{2n-2}}\,dx.$$
Numerically:
$$L(1) = \sqrt2 \approx 1.4142,\quad L(2) \approx 1.4789,\quad L(4) \approx 1.6002,\quad L(10) \approx 1.7544,\quad L(100) \approx 1.9517.$$
As $n \to \infty$ the curve approaches the broken line from $(0,0)$ to $(1,1)$ along the square's edges, whose length is $2$; indeed $L(10{,}000) \approx 1.999$. So the guess for $n = 10{,}000$ is $\boxed{2}$ (more precisely, just under $2$).
