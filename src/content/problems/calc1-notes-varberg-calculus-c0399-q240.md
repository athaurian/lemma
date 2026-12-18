---
id: "calc1-notes-varberg-calculus-c0399-q240"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 14
question_label: "14"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q240.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{w^3}{1 - w^2}\,dw$$

## Hint

Substitute $u = 1 - w^2$, so that $w\,dw = -\frac{1}{2}du$ and $w^2 = 1 - u$.

## Solution

Let $u = 1 - w^2$. Then $du = -2w\,dw$ and $w^2 = 1 - u$, so

$$\int \frac{w^3}{1 - w^2}\,dw = \int \frac{w^2}{1 - w^2}\,w\,dw = -\frac{1}{2}\int \frac{1 - u}{u}\,du = -\frac{1}{2}\ln|u| + \frac{u}{2} + C.$$

Back-substituting and absorbing the constant $\frac{1}{2}$ into $C$,

$$\int \frac{w^3}{1 - w^2}\,dw = \boxed{-\frac{w^2}{2} - \frac{1}{2}\ln|1 - w^2| + C}.$$
