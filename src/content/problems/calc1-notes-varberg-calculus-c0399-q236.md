---
id: "calc1-notes-varberg-calculus-c0399-q236"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 10
question_label: "10"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q236.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{\sin x + \cos x}{\tan x}\,dx$$

## Hint

Write $\tan x = \frac{\sin x}{\cos x}$ and split the integrand.

## Solution

Since

$$\frac{\sin x + \cos x}{\tan x} = \cos x + \frac{\cos^2 x}{\sin x}$$

and $\frac{\cos^2 x}{\sin x} = \csc x - \sin x$,

$$\int \frac{\sin x + \cos x}{\tan x}\,dx = \int (\cos x + \csc x - \sin x)\,dx = \boxed{\sin x + \cos x + \ln|\csc x - \cot x| + C}.$$

Since $\csc x - \cot x = \tan\frac{x}{2}$, the logarithmic term is also $\ln\left|\tan\frac{x}{2}\right|$.
