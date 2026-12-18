---
id: "calc1-notes-varberg-calculus-c0399-q255"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 29
question_label: "29"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q255.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral.

$$\int \tan^{3/2} x \sec^4 x\,dx$$

## Hint

Write $\sec^4 x = (1+\tan^2 x)\sec^2 x$ and substitute $u = \tan x$.

## Solution

Let $u = \tan x$, so $du = \sec^2 x\,dx$ and

$$\sec^4 x\,dx = (1+\tan^2 x)\sec^2 x\,dx = (1+u^2)\,du.$$

Then

$$\int \tan^{3/2} x \sec^4 x\,dx = \int u^{3/2}(1+u^2)\,du = \int \left(u^{3/2}+u^{7/2}\right)du = \frac{2}{5}u^{5/2}+\frac{2}{9}u^{9/2}+C,$$

so

$$\int \tan^{3/2} x \sec^4 x\,dx = \boxed{\frac{2}{5}\tan^{5/2} x+\frac{2}{9}\tan^{9/2} x+C}.$$
