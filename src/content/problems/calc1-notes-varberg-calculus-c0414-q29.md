---
id: "calc1-notes-varberg-calculus-c0414-q29"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 19
question_label: "Sample Test Problem 19"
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

$$\int x\cot^2 x\,dx$$

## Hint

Use $\cot^2 x = \csc^2 x - 1$ and integrate $x\csc^2 x$ by parts.

## Solution

Since $\cot^2 x = \csc^2 x - 1$,
$$\int x\cot^2 x\,dx = \int x\csc^2 x\,dx - \int x\,dx.$$
For $\int x\csc^2 x\,dx$, take $u = x$, $dv = \csc^2 x\,dx$, so $v = -\cot x$,
$$\int x\csc^2 x\,dx = -x\cot x + \int \cot x\,dx = -x\cot x + \ln|\sin x|.$$
So
$$\int x\cot^2 x\,dx = \boxed{-x\cot x + \ln|\sin x| - \frac{x^2}{2} + C}.$$

## Rubric Notes

Official answer key: $-x\cot x - \frac{1}{2}x^2 + \ln|\sin x| + C$.
