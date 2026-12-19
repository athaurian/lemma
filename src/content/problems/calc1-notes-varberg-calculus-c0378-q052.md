---
id: calc1-notes-varberg-calculus-c0378-q052
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 52
question_label: '52'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q052.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{3-x}{\sqrt{16+6x-x^2}}\,dx$

## Hint

Write $3-x$ using the derivative of $16+6x-x^2$, which is $6-2x$.

## Solution

Since $3-x = \frac{6-2x}{2}$, the integral is $\frac{1}{2}\int\frac{6-2x}{\sqrt{16+6x-x^2}}\,dx = \boxed{\sqrt{16+6x-x^2} + C}$.
