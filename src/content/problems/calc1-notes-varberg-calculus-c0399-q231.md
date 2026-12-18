---
id: "calc1-notes-varberg-calculus-c0399-q231"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 5
question_label: "5"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q231.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{y^3 + y}{y + 1}\,dy$$

## Hint

The integrand is an improper fraction, so divide the numerator by the denominator first.

## Solution

Divide the numerator by the denominator:

$$\frac{y^3 + y}{y + 1} = y^2 - y + 2 - \frac{2}{y + 1}.$$

So

$$\int \frac{y^3 + y}{y + 1}\,dy = \boxed{\frac{y^3}{3} - \frac{y^2}{2} + 2y - 2\ln|y + 1| + C}.$$
