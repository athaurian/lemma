---
id: "calc1-notes-varberg-calculus-c0399-q228"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 2
question_label: "2"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q228.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \cot^2(2u)\,du$$

## Hint

Use the identity $\cot^2\theta = \csc^2\theta - 1$ to reduce the integrand to standard forms.

## Solution

With $\theta = 2u$,

$$\int \cot^2(2u)\,du = \int \left(\csc^2(2u) - 1\right)\,du = \boxed{-\frac{\cot(2u)}{2} - u + C}.$$

The derivative of this antiderivative is $\csc^2(2u) - 1 = \cot^2(2u)$, so the result is correct.
