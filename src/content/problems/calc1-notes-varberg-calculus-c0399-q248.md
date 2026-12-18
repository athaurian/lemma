---
id: "calc1-notes-varberg-calculus-c0399-q248"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 22
question_label: "22"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q248.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \ln(y^2+9)\,dy$$

## Hint

Integrate by parts with $u = \ln(y^2+9)$ and $dv = dy$.

## Solution

Take $u = \ln(y^2+9)$ and $dv = dy$, so $du = \frac{2y}{y^2+9}\,dy$ and $v = y$. Then

$$\int \ln(y^2+9)\,dy = y\ln(y^2+9) - \int \frac{2y^2}{y^2+9}\,dy.$$

Since $\frac{2y^2}{y^2+9} = 2 - \frac{18}{y^2+9}$ and $\int \frac{18}{y^2+9}\,dy = 6\arctan\frac{y}{3}$,

$$\int \ln(y^2+9)\,dy = \boxed{y\ln(y^2+9) - 2y + 6\arctan\frac{y}{3} + C}.$$
