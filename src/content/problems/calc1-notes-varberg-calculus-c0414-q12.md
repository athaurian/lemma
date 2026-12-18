---
id: "calc1-notes-varberg-calculus-c0414-q12"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 2
question_label: "Sample Test Problem 2"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q12.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \cot^2(2u)\,du$$

## Hint

Use the identity $\cot^2\theta = \csc^2\theta - 1$.

## Solution

Since $\cot^2(2u) = \csc^2(2u) - 1$,
$$\int \cot^2(2u)\,du = \int \csc^2(2u)\,du - \int du = \boxed{-\frac{1}{2}\cot(2u) - u + C}.$$
