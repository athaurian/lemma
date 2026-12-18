---
id: "calc1-notes-varberg-calculus-c0414-q48"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 38
question_label: "Sample Test Problem 38"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q48.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \frac{\sin t\,dt}{\sqrt{1+\cos t}}$$

## Hint

Substitute $u = 1+\cos t$.

## Solution

Let $u = 1+\cos t$, so $du = -\sin t\,dt$. Then
$$\int \frac{\sin t}{\sqrt{1+\cos t}}\,dt = -\int u^{-1/2}\,du = -2\sqrt{u} + C = \boxed{-2\sqrt{1+\cos t} + C}.$$
