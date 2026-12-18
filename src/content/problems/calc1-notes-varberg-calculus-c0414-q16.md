---
id: "calc1-notes-varberg-calculus-c0414-q16"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 6
question_label: "Sample Test Problem 6"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q16.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \sin^3(2t)\,dt$$

## Hint

Write $\sin^3(2t) = (1-\cos^2 2t)\sin 2t$ and substitute $u = \cos 2t$.

## Solution

Let $u = \cos 2t$, $du = -2\sin 2t\,dt$. Since $\sin^3 2t = (1-\cos^2 2t)\sin 2t$,
$$\int \sin^3(2t)\,dt = -\frac{1}{2}\int (1-u^2)\,du = -\frac{u}{2} + \frac{u^3}{6} + C = \boxed{-\frac{1}{2}\cos 2t + \frac{1}{6}\cos^3 2t + C}.$$
