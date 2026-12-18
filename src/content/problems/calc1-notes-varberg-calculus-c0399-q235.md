---
id: "calc1-notes-varberg-calculus-c0399-q235"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 9
question_label: "9"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q235.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{e^{2t}}{e^t - 2}\,dt$$

## Hint

Substitute $u = e^t$, so that $e^{2t}\,dt = u\,du$.

## Solution

Let $u = e^t$. Then $du = e^t\,dt$ and $e^{2t}\,dt = u\,du$, so

$$\int \frac{e^{2t}}{e^t - 2}\,dt = \int \frac{u}{u - 2}\,du = \int \left(1 + \frac{2}{u - 2}\right)\,du = u + 2\ln|u - 2| + C.$$

Back-substituting,

$$\int \frac{e^{2t}}{e^t - 2}\,dt = \boxed{e^t + 2\ln|e^t - 2| + C}.$$
