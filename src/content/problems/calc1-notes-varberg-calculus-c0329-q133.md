---
id: "calc1-notes-varberg-calculus-c0329-q133"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 1
question_label: "6.5 Exercise 1"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q133.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A force of 6 pounds is required to keep a spring stretched $\frac12$ foot beyond its normal length. Find the value of the spring constant and the work done in stretching the spring $\frac12$ foot beyond its natural length.

## Hint

Hooke's Law: $F = kx$. Use $F(1/2) = 6$, then integrate $kx$ from $0$ to $1/2$.

## Solution

By Hooke's Law, $6 = k\cdot\frac12$, so $k = \boxed{12}$ lb/ft. The work done in stretching from $0$ to $\frac12$ ft is
$$W = \int_0^{1/2} 12x\,dx = \left[6x^2\right]_0^{1/2} = \boxed{\frac{3}{2}} \text{ ft-lb}.$$
