---
id: calc1-notes-varberg-calculus-c0399-q060
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 25
question_label: '25'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q060.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{3x^2-21x+32}{x^3-8x^2+16x}\,dx$

## Hint

Factor $x^3-8x^2+16x = x(x-4)^2$.

## Solution

$\frac{3x^2-21x+32}{x(x-4)^2} = \frac{2}{x}+\frac{1}{x-4}-\frac{1}{(x-4)^2}$, so the integral is $\boxed{2\ln|x|+\ln|x-4|+\frac{1}{x-4}+C}$.
