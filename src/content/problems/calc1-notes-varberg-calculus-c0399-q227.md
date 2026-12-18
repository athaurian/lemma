---
id: "calc1-notes-varberg-calculus-c0399-q227"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 1
question_label: "1"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q227.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int_0^4 \frac{t}{\sqrt{9+t^2}}\,dt$$

## Hint

Substitute $u = 9+t^2$ so that the numerator supplies $du$ up to a constant.

## Solution

Let $u = 9 + t^2$, so $du = 2t\,dt$ and $t\,dt = \frac{1}{2}du$. The limits are $u = 9$ at $t = 0$ and $u = 25$ at $t = 4$, so

$$\int_0^4 \frac{t}{\sqrt{9+t^2}}\,dt = \frac{1}{2}\int_9^{25} u^{-1/2}\,du = \left[u^{1/2}\right]_9^{25} = 5 - 3 = \boxed{2}.$$
