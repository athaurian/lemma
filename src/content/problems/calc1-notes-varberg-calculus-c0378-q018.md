---
id: calc1-notes-varberg-calculus-c0378-q018
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 18
question_label: '18'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q018.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^3+7x}{x-1}\,dx$

## Hint

Divide the polynomial first.

## Solution

Since $\frac{x^3+7x}{x-1} = x^2 + x + 8 + \frac{8}{x-1}$, $\int\frac{x^3+7x}{x-1}\,dx = \boxed{\frac{x^3}{3} + \frac{x^2}{2} + 8x + 8\ln|x-1| + C}$.
