---
id: "calc1-notes-varberg-calculus-c0399-q253"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 27
question_label: "27"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q253.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \tan^3 2x\sec 2x\,dx$$

## Hint

Write $\tan^3 2x\sec 2x = (\sec^2 2x - 1)\sec 2x\tan 2x$ and substitute $u = \sec 2x$.

## Solution

Since $\tan^2 2x = \sec^2 2x - 1$,

$$\int \tan^3 2x\sec 2x\,dx = \int (\sec^2 2x - 1)\sec 2x\tan 2x\,dx.$$

Let $u = \sec 2x$, so $du = 2\sec 2x\tan 2x\,dx$. Then

$$\int \tan^3 2x\sec 2x\,dx = \frac{1}{2}\int (u^2-1)\,du = \frac{u^3}{6} - \frac{u}{2} + C = \boxed{\frac{\sec^3 2x}{6} - \frac{\sec 2x}{2} + C}.$$
