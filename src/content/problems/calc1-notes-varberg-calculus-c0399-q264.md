---
id: "calc1-notes-varberg-calculus-c0399-q264"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 38
question_label: "38"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q264.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral.

$$\int \frac{\sin t}{\sqrt{1+\cos t}}\,dt$$

## Hint

Substitute $u = 1+\cos t$.

## Solution

Let $u = 1+\cos t$, so $du = -\sin t\,dt$. Then

$$\int \frac{\sin t}{\sqrt{1+\cos t}}\,dt = -\int u^{-1/2}\,du = -2u^{1/2}+C = \boxed{-2\sqrt{1+\cos t}+C}.$$
