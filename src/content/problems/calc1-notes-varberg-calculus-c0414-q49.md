---
id: "calc1-notes-varberg-calculus-c0414-q49"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 39
question_label: "Sample Test Problem 39"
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

$$\int \frac{\sin y\cos y}{9+\cos^4 y}\,dy$$

## Hint

Substitute $u = \cos^2 y$, so $du = -2\sin y\cos y\,dy$.

## Solution

Let $u = \cos^2 y$, so $du = -2\sin y\cos y\,dy$. Then
$$\int \frac{\sin y\cos y}{9+\cos^4 y}\,dy = -\frac{1}{2}\int \frac{du}{9+u^2} = -\frac{1}{6}\arctan\frac{u}{3} + C = \boxed{-\frac{1}{6}\arctan\frac{\cos^2 y}{3} + C}.$$

## Rubric Notes

Official answer key: $-\frac{1}{6}\tan^{-1}\left(\frac{\cos^2 y}{3}\right) + C$.
