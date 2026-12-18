---
id: "calc1-notes-varberg-calculus-c0414-q61"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 51
question_label: "Sample Test Problem 51"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q61.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the region bounded by the curve $s = t/(t-1)^2$, $s = 0$, $t = -6$, and $t = 0$.

## Hint

On $[-6,0]$ the curve lies below the $t$-axis, so the area is $\int_{-6}^0 \frac{-t}{(t-1)^2}\,dt$.

## Solution

For $t\in[-6,0]$, $\frac{t}{(t-1)^2}\le 0$, so the area is
$$A = \int_{-6}^0 \frac{-t}{(t-1)^2}\,dt.$$
Let $u = t-1$, so $t = u+1$ and $dt = du$, with $u$ from $-7$ to $-1$,
$$A = \int_{-7}^{-1}\frac{-(u+1)}{u^2}\,du = \int_{-7}^{-1}\left(-\frac{1}{u}-\frac{1}{u^2}\right)du = \left[-\ln|u|+\frac{1}{u}\right]_{-7}^{-1}.$$
So
$$A = \left(0-1\right) - \left(-\ln 7-\frac{1}{7}\right) = \boxed{\ln 7 - \frac{6}{7}} \approx 1.089.$$
