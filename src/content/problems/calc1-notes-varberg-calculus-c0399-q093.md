---
id: calc1-notes-varberg-calculus-c0399-q093
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 4
question_label: '4'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q093.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x}{x^2-5x+6}\,dx$

## Hint

Factor $x^2-5x+6 = (x-2)(x-3)$.

## Solution

$\frac{x}{(x-2)(x-3)} = -\frac{2}{x-2}+\frac{3}{x-3}$, so the integral is $\boxed{-2\ln|x-2|+3\ln|x-3|+C}$.
