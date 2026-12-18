---
id: "calc1-notes-varberg-calculus-c0366-q131"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Review & Preview"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 4
question_label: "Review & Preview Problem 4"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q131.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 372)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int x e^{3x^2}\,dx$$

Evaluate the integrals in Problems 1-8.

## Hint

Substitute $u = 3x^2$, $du = 6x\,dx$.

## Solution

With $u = 3x^2$, $du = 6x\,dx$:
$$\int x e^{3x^2}\,dx = \frac{1}{6}\int e^u\,du = \boxed{\frac{e^{3x^2}}{6}+C}.$$
