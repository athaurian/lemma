---
id: "calc1-notes-varberg-calculus-c0414-q21"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 11
question_label: "Sample Test Problem 11"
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

$$\int \frac{dx}{\sqrt{16+4x-2x^2}}$$

## Hint

Complete the square under the radical.

## Solution

Complete the square,
$$16+4x-2x^2 = 18 - 2(x-1)^2 = 2\left(9-(x-1)^2\right).$$
With $u = x-1$, $du = dx$,
$$\int \frac{dx}{\sqrt{16+4x-2x^2}} = \frac{1}{\sqrt{2}}\int \frac{du}{\sqrt{9-u^2}} = \frac{1}{\sqrt{2}}\arcsin\frac{u}{3} + C = \boxed{\frac{1}{\sqrt{2}}\arcsin\frac{x-1}{3} + C}.$$

## Rubric Notes

Official answer key: $\frac{1}{\sqrt{2}}\sin^{-1}\left(\frac{x-1}{3}\right) + C$.
