---
id: "calc1-notes-varberg-calculus-c0399-q029"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.4"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-4"
question_number: 29
question_label: "29"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q029.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

Find $\int \frac{x\,dx}{x^2+9}$ by (a) an algebraic substitution and (b) a trigonometric substitution. Then reconcile your answers.

## Hint

(a) Let $u = x^2+9$. (b) Let $x = 3\tan\theta$.

## Solution

(a) With $u = x^2+9$, $du = 2x\,dx$, so the integral is $\boxed{\frac{1}{2}\ln(x^2+9)+C}$. (b) With $x = 3\tan\theta$, $dx = 3\sec^2\theta\,d\theta$ and $x^2+9 = 9\sec^2\theta$, so the integral is $\int\tan\theta\,d\theta = -\ln|\cos\theta|+C = \boxed{\frac{1}{2}\ln(x^2+9)-\ln 3+C}$. The two answers differ only by the constant $-\ln 3$.
