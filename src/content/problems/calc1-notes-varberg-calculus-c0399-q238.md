---
id: "calc1-notes-varberg-calculus-c0399-q238"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 12
question_label: "12"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q238.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int x^2 e^x\,dx$$

## Hint

Integrate by parts twice, differentiating $x^2$ each time.

## Solution

With $u = x^2$ and $dv = e^x\,dx$,

$$\int x^2 e^x\,dx = x^2 e^x - 2\int x e^x\,dx.$$

A second integration by parts on $\int x e^x\,dx$ with $u = x$ and $dv = e^x\,dx$ produces $\int x e^x\,dx = x e^x - e^x$. So

$$\int x^2 e^x\,dx = x^2 e^x - 2x e^x + 2e^x + C = \boxed{e^x(x^2 - 2x + 2) + C}.$$
