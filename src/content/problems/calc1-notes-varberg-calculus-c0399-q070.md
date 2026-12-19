---
id: calc1-notes-varberg-calculus-c0399-q070
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 35
question_label: '35'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q070.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^3-4x}{(x^2+1)^2}\,dx$

## Hint

Write $x^3-4x = x(x^2+1)-5x$.

## Solution

$\frac{x^3-4x}{(x^2+1)^2} = \frac{x}{x^2+1}-\frac{5x}{(x^2+1)^2}$, so the integral is $\boxed{\frac{1}{2}\ln(x^2+1)+\frac{5}{2(x^2+1)}+C}$.
