---
id: calc1-notes-varberg-calculus-c0399-q128
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 39
question_label: '39'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q128.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_2^3 \frac{x^2+2x-1}{(x-1)^2}\,dx$

## Hint

Divide: $x^2+2x-1 = (x-1)^2+4(x-1)+2$.

## Solution

$\frac{x^2+2x-1}{(x-1)^2} = 1+\frac{4}{x-1}+\frac{2}{(x-1)^2}$, so the integral is $\left[x+4\ln(x-1)-\frac{2}{x-1}\right]_2^3 = \boxed{2+4\ln 2}$.
