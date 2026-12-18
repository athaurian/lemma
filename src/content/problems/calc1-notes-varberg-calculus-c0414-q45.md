---
id: "calc1-notes-varberg-calculus-c0414-q45"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 35
question_label: "Sample Test Problem 35"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)"
has_diagram: false
---

## Problem

$$\int \frac{e^{4x}}{1+e^{8x}}\,dx$$

## Hint

Substitute $u = e^{4x}$, so $1+e^{8x} = 1+u^2$.

## Solution

Let $u = e^{4x}$, so $du = 4e^{4x}\,dx$ and $e^{8x} = u^2$. Then
$$\int \frac{e^{4x}}{1+e^{8x}}\,dx = \frac{1}{4}\int \frac{du}{1+u^2} = \frac{1}{4}\arctan u + C = \boxed{\frac{1}{4}\arctan\left(e^{4x}\right) + C}.$$

## Rubric Notes

Official answer key: $\frac{1}{4}\tan^{-1}(e^{4x}) + C$.
