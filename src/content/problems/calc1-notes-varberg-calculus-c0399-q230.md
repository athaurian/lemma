---
id: "calc1-notes-varberg-calculus-c0399-q230"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 4
question_label: "4"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q230.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int_0^{\pi/4} x\sin 2x\,dx$$

## Hint

Integrate by parts with $u = x$ and $dv = \sin 2x\,dx$.

## Solution

Let $u = x$ and $dv = \sin 2x\,dx$, so $du = dx$ and $v = -\frac{1}{2}\cos 2x$. Then

$$\int_0^{\pi/4} x\sin 2x\,dx = \left[-\frac{x}{2}\cos 2x\right]_0^{\pi/4} + \frac{1}{2}\int_0^{\pi/4}\cos 2x\,dx.$$

The boundary term is $-\frac{\pi}{8}\cos\frac{\pi}{2} + 0 = 0$, and

$$\frac{1}{2}\int_0^{\pi/4}\cos 2x\,dx = \left[\frac{1}{4}\sin 2x\right]_0^{\pi/4} = \boxed{\frac{1}{4}}.$$
