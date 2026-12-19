---
id: calc1-notes-varberg-calculus-c0399-q048
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 13
question_label: '13'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q048.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{2x^2+x-4}{x^3-x^2-2x}\,dx$

## Hint

Factor $x^3-x^2-2x = x(x-2)(x+1)$.

## Solution

$\frac{2x^2+x-4}{x(x-2)(x+1)} = \frac{2}{x}+\frac{1}{x-2}-\frac{1}{x+1}$, so the integral is $\boxed{2\ln|x|+\ln|x-2|-\ln|x+1|+C}$.
