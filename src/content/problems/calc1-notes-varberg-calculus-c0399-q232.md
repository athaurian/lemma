---
id: "calc1-notes-varberg-calculus-c0399-q232"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 6
question_label: "6"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q232.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \sin^3(2t)\,dt$$

## Hint

Split off one factor $\sin(2t)$ and rewrite the remaining square with $\sin^2 = 1 - \cos^2$.

## Solution

Rewrite the integrand as

$$\sin^3(2t) = \left(1 - \cos^2(2t)\right)\sin(2t).$$

With $u = \cos 2t$ and $du = -2\sin 2t\,dt$,

$$\int \sin^3(2t)\,dt = -\frac{1}{2}\int (1 - u^2)\,du = -\frac{1}{2}\left(u - \frac{u^3}{3}\right) + C = \boxed{-\frac{\cos 2t}{2} + \frac{\cos^3 2t}{6} + C}.$$
