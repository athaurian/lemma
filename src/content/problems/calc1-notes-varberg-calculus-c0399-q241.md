---
id: "calc1-notes-varberg-calculus-c0399-q241"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 15
question_label: "15"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q241.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{\tan x}{\ln|\cos x|}\,dx$$

## Hint

Substitute $u = \ln|\cos x|$, since $du = -\tan x\,dx$.

## Solution

Let $u = \ln|\cos x|$. Then $du = -\tan x\,dx$ and

$$\int \frac{\tan x}{\ln|\cos x|}\,dx = -\int \frac{du}{u} = -\ln|u| + C = \boxed{-\ln\left|\ln|\cos x|\right| + C}.$$
