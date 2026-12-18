---
id: "calc1-notes-varberg-calculus-c0399-q247"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 21
question_label: "21"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q247.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{\ln t}{t}\,dt$$

## Hint

Substitute $u = \ln t$.

## Solution

Let $u = \ln t$, so $du = dt/t$. Then

$$\int \frac{\ln t}{t}\,dt = \int u\,du = \frac{u^2}{2} + C = \boxed{\frac{(\ln t)^2}{2} + C}.$$
