---
id: "calc1-notes-varberg-calculus-c0414-q19"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 9
question_label: "Sample Test Problem 9"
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

$$\int \frac{e^{2t}}{e^t-2}\,dt$$

## Hint

Substitute $u = e^t$, so $dt = du/u$.

## Solution

Let $u = e^t$. Then $du = e^t\,dt$ and $dt = du/u$. So
$$\int \frac{e^{2t}}{e^t-2}\,dt = \int \frac{u}{u-2}\,du = \int \left(1 + \frac{2}{u-2}\right)du = u + 2\ln|u-2| + C.$$
Back in $t$,
$$\int \frac{e^{2t}}{e^t-2}\,dt = \boxed{e^t + 2\ln|e^t-2| + C}.$$

## Rubric Notes

Official answer key: $e^t + 2\ln|e^t-2| + C$.
