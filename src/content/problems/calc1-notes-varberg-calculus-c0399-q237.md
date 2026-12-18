---
id: "calc1-notes-varberg-calculus-c0399-q237"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 11
question_label: "11"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q237.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{dx}{\sqrt{16 + 4x - 2x^2}}$$

## Hint

Complete the square in the radicand.

## Solution

Complete the square:

$$16 + 4x - 2x^2 = 18 - 2(x - 1)^2 = 2\left(9 - (x - 1)^2\right).$$

So

$$\int \frac{dx}{\sqrt{16 + 4x - 2x^2}} = \frac{1}{\sqrt{2}}\int \frac{dx}{\sqrt{9 - (x - 1)^2}} = \boxed{\frac{1}{\sqrt{2}}\sin^{-1}\left(\frac{x - 1}{3}\right) + C}.$$
