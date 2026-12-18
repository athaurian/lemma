---
id: "calc1-notes-varberg-calculus-c0399-q233"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 7
question_label: "7"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q233.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{y - 2}{y^2 - 4y + 2}\,dy$$

## Hint

Substitute $u = y^2 - 4y + 2$, whose derivative is $2(y - 2)$.

## Solution

Let $u = y^2 - 4y + 2$. Then $du = 2(y - 2)\,dy$ and

$$\int \frac{y - 2}{y^2 - 4y + 2}\,dy = \frac{1}{2}\int \frac{du}{u} = \boxed{\frac{1}{2}\ln|y^2 - 4y + 2| + C}.$$
