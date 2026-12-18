---
id: "calc1-notes-varberg-calculus-c0414-q36"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 26
question_label: "Sample Test Problem 26"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q36.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \cos^4\frac{x}{2}\,dx$$

## Hint

Use the half-angle identity $\cos^2\frac{x}{2} = \frac{1+\cos x}{2}$ twice.

## Solution

Squaring the half-angle identity,
$$\cos^4\frac{x}{2} = \left(\frac{1+\cos x}{2}\right)^2 = \frac{1+2\cos x+\cos^2 x}{4}.$$
Then use $\cos^2 x = \frac{1+\cos 2x}{2}$,
$$\cos^4\frac{x}{2} = \frac{1}{4}\left(1+2\cos x+\frac{1+\cos 2x}{2}\right) = \frac{3}{8} + \frac{1}{2}\cos x + \frac{1}{8}\cos 2x.$$
Integrating,
$$\int \cos^4\frac{x}{2}\,dx = \boxed{\frac{3x}{8} + \frac{1}{2}\sin x + \frac{1}{16}\sin 2x + C}.$$
