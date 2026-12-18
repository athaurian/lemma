---
id: "calc1-notes-varberg-calculus-c0414-q40"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 30
question_label: "Sample Test Problem 30"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q40.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \frac{dt}{t\left(t^{1/6}+1\right)}$$

## Hint

Substitute $u = t^{1/6}$, so $t = u^6$ and $dt = 6u^5\,du$.

## Solution

Let $u = t^{1/6}$, so $t = u^6$ and $dt = 6u^5\,du$. Then
$$\int \frac{dt}{t(t^{1/6}+1)} = \int \frac{6u^5\,du}{u^6(u+1)} = 6\int \frac{du}{u(u+1)} = 6\int\left(\frac{1}{u}-\frac{1}{u+1}\right)du.$$
So
$$= 6\ln|u| - 6\ln|u+1| + C = \boxed{6\ln\left|\frac{t^{1/6}}{t^{1/6}+1}\right| + C}.$$
