---
id: "calc1-notes-varberg-calculus-c0399-q254"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q254.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{dx}{1+\sqrt{x}}$$

## Hint

Substitute $u = \sqrt{x}$, so $x = u^2$ and $dx = 2u\,du$.

## Solution

Let $u = \sqrt{x}$, so $x = u^2$ and $dx = 2u\,du$. Then

$$\int \frac{dx}{1+\sqrt{x}} = \int \frac{2u}{1+u}\,du = 2\int \left(1 - \frac{1}{1+u}\right)du = 2u - 2\ln(1+u) + C = \boxed{2\sqrt{x} - 2\ln(1+\sqrt{x}) + C}.$$
