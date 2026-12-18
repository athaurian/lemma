---
id: "calc1-notes-varberg-calculus-c0399-q261"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q261.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral.

$$\int \frac{e^{4x}}{1+e^{8x}}\,dx$$

## Hint

Substitute $u = e^{4x}$, so $e^{8x} = u^2$.

## Solution

Let $u = e^{4x}$, so $du = 4e^{4x}\,dx$ and $e^{8x} = u^2$. Then

$$\int \frac{e^{4x}}{1+e^{8x}}\,dx = \frac{1}{4}\int \frac{du}{1+u^2} = \frac{1}{4}\arctan u+C = \boxed{\frac{1}{4}\arctan\left(e^{4x}\right)+C}.$$
