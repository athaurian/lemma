---
id: "calc1-notes-varberg-calculus-c0414-q26"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 16
question_label: "Sample Test Problem 16"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q26.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \frac{3}{t^3-1}\,dt$$

## Hint

Factor $t^3-1 = (t-1)(t^2+t+1)$ and use partial fractions.

## Solution

Factor the denominator and decompose,
$$\frac{3}{(t-1)(t^2+t+1)} = \frac{1}{t-1} - \frac{t+2}{t^2+t+1}.$$
For the quadratic term, split the numerator along the derivative $2t+1$ of $t^2+t+1$,
$$\frac{t+2}{t^2+t+1} = \frac{1}{2}\cdot\frac{2t+1}{t^2+t+1} + \frac{3}{2}\cdot\frac{1}{\left(t+\frac{1}{2}\right)^2+\frac{3}{4}}.$$
Integrating each piece,
$$\int \frac{3}{t^3-1}\,dt = \boxed{\ln|t-1| - \frac{1}{2}\ln(t^2+t+1) - \sqrt{3}\arctan\frac{2t+1}{\sqrt{3}} + C}.$$
