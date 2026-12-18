---
id: "calc1-notes-varberg-calculus-c0414-q14"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 4
question_label: "Sample Test Problem 4"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q14.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int_0^{\pi/4} x\sin 2x\,dx$$

## Hint

Integrate by parts with $u = x$ and $dv = \sin 2x\,dx$.

## Solution

Let $u = x$, $dv = \sin 2x\,dx$, so $du = dx$ and $v = -\frac{1}{2}\cos 2x$. Then
$$\int x\sin 2x\,dx = -\frac{x}{2}\cos 2x + \frac{1}{2}\int \cos 2x\,dx = -\frac{x}{2}\cos 2x + \frac{1}{4}\sin 2x.$$
On $\left[0,\frac{\pi}{4}\right]$,
$$\int_0^{\pi/4} x\sin 2x\,dx = \left[-\frac{x}{2}\cos 2x + \frac{1}{4}\sin 2x\right]_0^{\pi/4} = \left(0 + \frac{1}{4}\right) - (0 + 0) = \boxed{\frac{1}{4}}.$$
