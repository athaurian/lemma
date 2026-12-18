---
id: "calc1-notes-varberg-calculus-c0414-q47"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 37
question_label: "Sample Test Problem 37"
points: null
language: "en"
topics:
  - "indefinite-integrals"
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

$$\int \frac{w}{\sqrt{w+5}}\,dw$$

## Hint

Substitute $u = w+5$, so $w = u-5$.

## Solution

Let $u = w+5$, so $w = u-5$ and $dw = du$. Then
$$\int \frac{w}{\sqrt{w+5}}\,dw = \int \frac{u-5}{\sqrt{u}}\,du = \int \left(u^{1/2} - 5u^{-1/2}\right)du = \frac{2}{3}u^{3/2} - 10u^{1/2} + C.$$
So
$$= \boxed{\frac{2}{3}(w+5)^{3/2} - 10\sqrt{w+5} + C}.$$

## Rubric Notes

Official answer key: $\frac{2}{3}(w+5)^{3/2} - 10(w+5)^{1/2} + C$.
