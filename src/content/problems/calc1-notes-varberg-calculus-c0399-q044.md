---
id: calc1-notes-varberg-calculus-c0399-q044
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 9
question_label: '9'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q044.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{2x+21}{2x^2+9x-5}\,dx$

## Hint

Factor $2x^2+9x-5 = (2x-1)(x+5)$.

## Solution

$\frac{2x+21}{(2x-1)(x+5)} = \frac{4}{2x-1}-\frac{1}{x+5}$, so the integral is $\boxed{2\ln|2x-1|-\ln|x+5|+C}$.
