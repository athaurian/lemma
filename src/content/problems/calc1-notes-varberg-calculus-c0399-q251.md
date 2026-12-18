---
id: "calc1-notes-varberg-calculus-c0399-q251"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 25
question_label: "25"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q251.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \sin^3\frac{x}{2}\cos\frac{x}{2}\,dx$$

## Hint

Substitute $u = \sin\frac{x}{2}$.

## Solution

Let $u = \sin\frac{x}{2}$, so $du = \frac{1}{2}\cos\frac{x}{2}\,dx$. Then

$$\int \sin^3\frac{x}{2}\cos\frac{x}{2}\,dx = 2\int u^3\,du = \frac{u^4}{2} + C = \boxed{\frac{1}{2}\sin^4\frac{x}{2} + C}.$$
