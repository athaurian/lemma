---
id: "calc1-notes-varberg-calculus-c0366-q134"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Review & Preview"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 7
question_label: "Review & Preview Problem 7"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q134.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 372)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int x\sqrt{x^2+2}\,dx$$

Evaluate the integrals in Problems 1-8.

## Hint

Substitute $u = x^2+2$, $du = 2x\,dx$.

## Solution

With $u = x^2+2$, $du = 2x\,dx$:
$$\int x\sqrt{x^2+2}\,dx = \frac{1}{2}\int \sqrt{u}\,du = \frac{1}{2}\cdot\frac{2u^{3/2}}{3}+C = \boxed{\frac{(x^2+2)^{3/2}}{3}+C}.$$
