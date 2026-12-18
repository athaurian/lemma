---
id: "calc1-notes-varberg-calculus-c0414-q50"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 40
question_label: "Sample Test Problem 40"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q50.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \sqrt{1-6x-x^2}\,dx$$

## Hint

Complete the square as $10-(x+3)^2$ and use $\int\sqrt{a^2-u^2}\,du = \frac{u}{2}\sqrt{a^2-u^2} + \frac{a^2}{2}\arcsin\frac{u}{a}$.

## Solution

Complete the square,
$$1-6x-x^2 = 10-(x+3)^2.$$
With $u = x+3$ and $a = \sqrt{10}$,
$$\int \sqrt{10-u^2}\,du = \frac{u}{2}\sqrt{10-u^2} + 5\arcsin\frac{u}{\sqrt{10}} + C.$$
So
$$\int \sqrt{1-6x-x^2}\,dx = \boxed{\frac{x+3}{2}\sqrt{1-6x-x^2} + 5\arcsin\frac{x+3}{\sqrt{10}} + C}.$$
