---
id: "calc1-notes-varberg-calculus-c0268-q70"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q70.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)"
---

## Problem

Calculate the Riemann sum $\sum_{i=1}^{n} f(x_i)\Delta x_i$ for the given data.

$$f(x) = -\frac{x}{2}+3,\quad P: -3 < -1.3 < 0 < 0.9 < 2,\quad x_1 = -2,\ x_2 = -0.5,\ x_3 = 0,\ x_4 = 2$$

## Hint

Compute each width as the gap between consecutive partition points, then multiply by $f$ at the sample point inside that subinterval.

## Solution

The widths are $1.7, 1.3, 0.9, 1.1$, and

$$f(-2) = 4,\quad f(-0.5) = 3.25,\quad f(0) = 3,\quad f(2) = 2.$$

Therefore

$$\sum_{i=1}^{4} f(x_i)\Delta x_i = 4(1.7)+3.25(1.3)+3(0.9)+2(1.1) = 6.8+4.225+2.7+2.2 = \boxed{15.925}.$$
