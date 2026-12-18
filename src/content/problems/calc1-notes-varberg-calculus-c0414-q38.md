---
id: "calc1-notes-varberg-calculus-c0414-q38"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 28
question_label: "Sample Test Problem 28"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q38.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \frac{\sqrt{x}}{1+\sqrt{x}}\,dx$$

## Hint

Substitute $u = \sqrt{x}$, so $x = u^2$ and $dx = 2u\,du$.

## Solution

Let $u = \sqrt{x}$, so $x = u^2$ and $dx = 2u\,du$. Then
$$\int \frac{\sqrt{x}}{1+\sqrt{x}}\,dx = \int \frac{2u^2}{1+u}\,du = 2\int\left(u-1+\frac{1}{1+u}\right)du.$$
So
$$= u^2 - 2u + 2\ln|1+u| + C = \boxed{x - 2\sqrt{x} + 2\ln(1+\sqrt{x}) + C}.$$
