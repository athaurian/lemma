---
id: "calc1-notes-varberg-calculus-c0414-q31"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 21
question_label: "Sample Test Problem 21"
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

$$\int \frac{\ln t^2}{t}\,dt$$

## Hint

Use $\ln t^2 = 2\ln t$ for $t>0$, or substitute $u = \ln t^2$.

## Solution

Let $u = \ln t^2$. Then $du = \frac{2}{t}\,dt$, so
$$\int \frac{\ln t^2}{t}\,dt = \frac{1}{2}\int u\,du = \frac{u^2}{4} + C = \boxed{\frac{1}{4}\left[\ln t^2\right]^2 + C}.$$
Equivalently, for $t>0$, the integral is $(\ln t)^2 + C$.

## Rubric Notes

Official answer key: $\frac{1}{4}[\ln(t^2)]^2 + C$.
