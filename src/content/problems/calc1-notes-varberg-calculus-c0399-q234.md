---
id: "calc1-notes-varberg-calculus-c0399-q234"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 8
question_label: "8"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q234.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int_0^{3/2} \frac{dy}{\sqrt{2y + 1}}$$

## Hint

Substitute $u = 2y + 1$.

## Solution

Let $u = 2y + 1$, so $du = 2\,dy$. The limits are $u = 1$ at $y = 0$ and $u = 4$ at $y = 3/2$, so

$$\int_0^{3/2} \frac{dy}{\sqrt{2y + 1}} = \frac{1}{2}\int_1^4 u^{-1/2}\,du = \left[u^{1/2}\right]_1^4 = 2 - 1 = \boxed{1}.$$
