---
id: "calc1-notes-varberg-calculus-c0414-q35"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 25
question_label: "Sample Test Problem 25"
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

$$\int \sin\frac{3x}{2}\cos\frac{x}{2}\,dx$$

## Hint

Use the product-to-sum identity $\sin A\cos B = \frac{1}{2}[\sin(A+B)+\sin(A-B)]$.

## Solution

With $A = \frac{3x}{2}$ and $B = \frac{x}{2}$,
$$\sin\frac{3x}{2}\cos\frac{x}{2} = \frac{1}{2}\left[\sin 2x + \sin x\right].$$
So
$$\int \sin\frac{3x}{2}\cos\frac{x}{2}\,dx = \frac{1}{2}\left[-\frac{\cos 2x}{2} - \cos x\right] + C = \boxed{-\frac{1}{4}\cos 2x - \frac{1}{2}\cos x + C}.$$

## Rubric Notes

Official answer key: $-\frac{1}{2}\cos x - \frac{1}{4}\cos 2x + C$.
