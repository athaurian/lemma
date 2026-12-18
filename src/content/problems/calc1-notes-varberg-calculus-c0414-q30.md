---
id: "calc1-notes-varberg-calculus-c0414-q30"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 20
question_label: "Sample Test Problem 20"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q30.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \frac{\sin\sqrt{x}}{\sqrt{x}}\,dx$$

## Hint

Substitute $u = \sqrt{x}$, so $dx = 2u\,du$.

## Solution

Let $u = \sqrt{x}$, so $dx = 2u\,du$ and $du = dx/(2\sqrt{x})$. Then
$$\int \frac{\sin\sqrt{x}}{\sqrt{x}}\,dx = 2\int \sin u\,du = -2\cos u + C = \boxed{-2\cos\sqrt{x} + C}.$$
