---
id: "calc1-notes-varberg-calculus-c0399-q265"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 39
question_label: "39"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q265.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral.

$$\int \frac{\sin y\cos y}{9+\cos^4 y}\,dy$$

## Hint

Substitute $u = \cos^2 y$, so $du = -2\sin y\cos y\,dy$.

## Solution

Let $u = \cos^2 y$, so $du = -2\sin y\cos y\,dy$ and $\cos^4 y = u^2$. Then

$$\int \frac{\sin y\cos y}{9+\cos^4 y}\,dy = -\frac{1}{2}\int \frac{du}{9+u^2} = -\frac{1}{6}\arctan\frac{u}{3}+C = \boxed{-\frac{1}{6}\arctan\left(\frac{\cos^2 y}{3}\right)+C}.$$
