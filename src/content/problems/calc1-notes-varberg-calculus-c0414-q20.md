---
id: "calc1-notes-varberg-calculus-c0414-q20"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 10
question_label: "Sample Test Problem 10"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q20.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \frac{\sin x+\cos x}{\tan x}\,dx$$

## Hint

Write $\tan x = \sin x/\cos x$ and split the integrand.

## Solution

Since $\dfrac{\sin x+\cos x}{\tan x} = (\sin x+\cos x)\dfrac{\cos x}{\sin x} = \cos x + \dfrac{\cos^2 x}{\sin x}$ and $\cos^2 x = 1-\sin^2 x$,
$$\int \frac{\sin x+\cos x}{\tan x}\,dx = \int \cos x\,dx + \int \csc x\,dx - \int \sin x\,dx.$$
So the integral is
$$\boxed{\sin x + \ln|\csc x-\cot x| + \cos x + C}.$$
