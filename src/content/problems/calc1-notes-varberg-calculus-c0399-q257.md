---
id: "calc1-notes-varberg-calculus-c0399-q257"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 31
question_label: "31"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q257.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral.

$$\int \frac{e^{2y}}{\sqrt{9-e^{2y}}}\,dy$$

## Hint

Substitute $u = 9-e^{2y}$.

## Solution

Let $u = 9-e^{2y}$, so $du = -2e^{2y}\,dy$. Then

$$\int \frac{e^{2y}}{\sqrt{9-e^{2y}}}\,dy = -\frac{1}{2}\int u^{-1/2}\,du = -u^{1/2}+C = \boxed{-\sqrt{9-e^{2y}}+C}.$$
