---
id: calc1-notes-varberg-calculus-c0399-q042
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 7
question_label: '7'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q042.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{3x-13}{x^2+3x-10}\,dx$

## Hint

Factor $x^2+3x-10 = (x+5)(x-2)$.

## Solution

$\frac{3x-13}{(x+5)(x-2)} = \frac{4}{x+5}-\frac{1}{x-2}$, so the integral is $\boxed{4\ln|x+5|-\ln|x-2|+C}$.
