---
id: "calc1-notes-varberg-calculus-c0399-q139"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.6"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-6"
question_number: 50
question_label: "50"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q139.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

Find $c$ so that $\int_{-c}^{c} \frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx = 0.95$. Hint: Use symmetry.

## Hint

By symmetry the integral is $2\int_0^c \frac{e^{-x^2/2}}{\sqrt{2\pi}}dx$.

## Solution

By symmetry, $2\int_0^c\frac{e^{-x^2/2}}{\sqrt{2\pi}}dx = 0.95$, so $\int_0^c = 0.475$ and $c\approx \boxed{1.960}$, the familiar 95 percent normal value.
