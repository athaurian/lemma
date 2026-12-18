---
id: "calc1-notes-varberg-calculus-c0414-q42"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 32
question_label: "Sample Test Problem 32"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q42.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \cos^5 x\sqrt{\sin x}\,dx$$

## Hint

Write $\cos^5 x = (1-\sin^2 x)^2\cos x$ and substitute $u = \sin x$.

## Solution

Since $\cos^5 x = (1-\sin^2 x)^2\cos x$, with $u = \sin x$, $du = \cos x\,dx$,
$$\int \cos^5 x\sqrt{\sin x}\,dx = \int (1-u^2)^2u^{1/2}\,du = \int \left(u^{1/2} - 2u^{5/2} + u^{9/2}\right)du.$$
So
$$= \frac{2}{3}u^{3/2} - \frac{4}{7}u^{7/2} + \frac{2}{11}u^{11/2} + C = \boxed{\frac{2}{3}\sin^{3/2}x - \frac{4}{7}\sin^{7/2}x + \frac{2}{11}\sin^{11/2}x + C}.$$
