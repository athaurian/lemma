---
id: "calc1-notes-varberg-calculus-c0414-q11"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 1
question_label: "Sample Test Problem 1"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)"
has_diagram: false
---

## Problem

$$\int_0^4 \frac{t}{\sqrt{9+t^2}}\,dt$$

## Hint

Substitute $u = 9+t^2$ and change the limits.

## Solution

Let $u = 9+t^2$, so $du = 2t\,dt$. When $t=0$, $u=9$. When $t=4$, $u=25$. Then
$$\int_0^4 \frac{t}{\sqrt{9+t^2}}\,dt = \frac{1}{2}\int_9^{25} u^{-1/2}\,du = \Bigl[\sqrt{u}\Bigr]_9^{25} = 5-3 = \boxed{2}.$$

## Rubric Notes

Official answer key: $2$.
