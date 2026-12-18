---
id: "calc1-notes-varberg-calculus-c0399-q246"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 20
question_label: "20"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q246.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{\sin\sqrt{x}}{\sqrt{x}}\,dx$$

## Hint

Substitute $u = \sqrt{x}$.

## Solution

Let $u = \sqrt{x}$, so $du = \frac{dx}{2\sqrt{x}}$ and $dx/\sqrt{x} = 2\,du$. Then

$$\int \frac{\sin\sqrt{x}}{\sqrt{x}}\,dx = 2\int \sin u\,du = -2\cos u + C = \boxed{-2\cos\sqrt{x} + C}.$$
