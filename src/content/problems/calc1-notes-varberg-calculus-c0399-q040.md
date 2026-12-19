---
id: calc1-notes-varberg-calculus-c0399-q040
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 5
question_label: '5'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q040.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x-1}{x^2+3x-4}\,dx$

## Hint

Factor the denominator: $x^2+3x-4 = (x+4)(x-1)$.

## Solution

Since $x^2+3x-4 = (x+4)(x-1)$, the integrand is $\frac{1}{x+4}$, so the integral is $\boxed{\ln|x+4|+C}$.
