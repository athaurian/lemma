---
id: "calc1-notes-varberg-calculus-c0414-q28"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 18
question_label: "Sample Test Problem 18"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q28.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \frac{(\ln y)^5}{y}\,dy$$

## Hint

Substitute $u = \ln y$.

## Solution

Let $u = \ln y$, $du = dy/y$. Then
$$\int \frac{(\ln y)^5}{y}\,dy = \int u^5\,du = \frac{u^6}{6} + C = \boxed{\frac{(\ln y)^6}{6} + C}.$$
