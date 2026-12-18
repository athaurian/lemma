---
id: "calc1-notes-varberg-calculus-c0414-q41"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 31
question_label: "Sample Test Problem 31"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)"
has_diagram: false
---

## Problem

$$\int \frac{e^{2y}}{\sqrt{9-e^{2y}}}\,dy$$

## Hint

Substitute $u = 9-e^{2y}$.

## Solution

Let $u = 9-e^{2y}$, so $du = -2e^{2y}\,dy$. Then
$$\int \frac{e^{2y}}{\sqrt{9-e^{2y}}}\,dy = -\frac{1}{2}\int u^{-1/2}\,du = -\sqrt{u} + C = \boxed{-\sqrt{9-e^{2y}} + C}.$$

## Rubric Notes

Official answer key: $-\sqrt{9-e^{2y}} + C$.
