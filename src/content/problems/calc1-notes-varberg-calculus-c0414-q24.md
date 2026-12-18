---
id: "calc1-notes-varberg-calculus-c0414-q24"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 14
question_label: "Sample Test Problem 14"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q24.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \frac{w^3}{1-w^2}\,dw$$

## Hint

Divide first, then substitute $u = 1-w^2$ for the remainder.

## Solution

Since
$$\frac{w^3}{1-w^2} = -w + \frac{w}{1-w^2},$$
(dividing $w^3$ by $1-w^2$ leaves remainder $w$),
$$\int \frac{w^3}{1-w^2}\,dw = -\frac{w^2}{2} + \int \frac{w}{1-w^2}\,dw.$$
With $u = 1-w^2$, $du = -2w\,dw$,
$$\int \frac{w}{1-w^2}\,dw = -\frac{1}{2}\ln|1-w^2|.$$
So
$$\int \frac{w^3}{1-w^2}\,dw = \boxed{-\frac{w^2}{2} - \frac{1}{2}\ln|1-w^2| + C}.$$
