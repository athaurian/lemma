---
id: "calc1-notes-varberg-calculus-c0399-q239"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 13
question_label: "13"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q239.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{dy}{\sqrt{2 + 3y^2}}$$

## Hint

Use the formula $\int \frac{dv}{\sqrt{v^2 + a^2}} = \ln\left|v + \sqrt{v^2 + a^2}\right|$ with $v = \sqrt{3}y$.

## Solution

Take $v = \sqrt{3}y$, so $dv = \sqrt{3}\,dy$ and $2 + 3y^2 = v^2 + 2$. Then

$$\int \frac{dy}{\sqrt{2 + 3y^2}} = \frac{1}{\sqrt{3}}\int \frac{dv}{\sqrt{v^2 + 2}} = \frac{1}{\sqrt{3}}\ln\left|v + \sqrt{v^2 + 2}\right| + C.$$

Back-substituting,

$$\int \frac{dy}{\sqrt{2 + 3y^2}} = \boxed{\frac{1}{\sqrt{3}}\ln\left|\sqrt{3}y + \sqrt{2 + 3y^2}\right| + C}.$$
