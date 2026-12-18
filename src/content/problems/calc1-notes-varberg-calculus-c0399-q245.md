---
id: "calc1-notes-varberg-calculus-c0399-q245"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 19
question_label: "19"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q245.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int x\cot^2 x\,dx$$

## Hint

Use $\cot^2 x = \csc^2 x - 1$ and integrate $x\csc^2 x$ by parts.

## Solution

Write $\cot^2 x = \csc^2 x - 1$, so

$$\int x\cot^2 x\,dx = \int x\csc^2 x\,dx - \int x\,dx.$$

For the first integral take $u = x$ and $dv = \csc^2 x\,dx$, so $du = dx$ and $v = -\cot x$:

$$\int x\csc^2 x\,dx = -x\cot x + \int \cot x\,dx = -x\cot x + \ln|\sin x|.$$

Collecting the pieces,

$$\int x\cot^2 x\,dx = \boxed{-x\cot x + \ln|\sin x| - \frac{x^2}{2} + C}.$$
