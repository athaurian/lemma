---
id: "calc1-notes-varberg-calculus-c0366-q132"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Review & Preview"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 5
question_label: "Review & Preview Problem 5"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q132.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 372)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \frac{\sin t}{\cos t}\,dt$$

Evaluate the integrals in Problems 1-8.

## Hint

Let $u = \cos t$, $du = -\sin t\,dt$, or recognize $\tan t$.

## Solution

With $u = \cos t$, $du = -\sin t\,dt$:
$$\int \frac{\sin t}{\cos t}\,dt = -\int \frac{du}{u} = -\ln|u|+C = \boxed{-\ln|\cos t|+C}.$$
Equivalently $\int\tan t\,dt = \ln|\sec t|+C$.
