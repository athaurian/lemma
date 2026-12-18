---
id: "calc1-notes-varberg-calculus-c0414-q32"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 22
question_label: "Sample Test Problem 22"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q32.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \ln(y^2+9)\,dy$$

## Hint

Integrate by parts with $u = \ln(y^2+9)$ and $dv = dy$.

## Solution

By parts with $u = \ln(y^2+9)$, $dv = dy$,
$$\int \ln(y^2+9)\,dy = y\ln(y^2+9) - \int \frac{2y^2}{y^2+9}\,dy.$$
Since $\frac{2y^2}{y^2+9} = 2 - \frac{18}{y^2+9}$,
$$\int \frac{2y^2}{y^2+9}\,dy = 2y - 18\cdot\frac{1}{3}\arctan\frac{y}{3} = 2y - 6\arctan\frac{y}{3}.$$
So
$$\int \ln(y^2+9)\,dy = \boxed{y\ln(y^2+9) - 2y + 6\arctan\frac{y}{3} + C}.$$
