---
id: "calc1-notes-varberg-calculus-c0399-q263"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 37
question_label: "37"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q263.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral.

$$\int \frac{w}{\sqrt{w+5}}\,dw$$

## Hint

Substitute $u = w+5$, so $w = u-5$.

## Solution

Let $u = w+5$, so $w = u-5$ and $dw = du$. Then

$$\int \frac{w}{\sqrt{w+5}}\,dw = \int \frac{u-5}{\sqrt{u}}\,du = \int \left(u^{1/2}-5u^{-1/2}\right)du = \frac{2}{3}u^{3/2}-10u^{1/2}+C,$$

so

$$\int \frac{w}{\sqrt{w+5}}\,dw = \boxed{\frac{2}{3}(w+5)^{3/2}-10\sqrt{w+5}+C}.$$
