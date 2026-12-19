---
id: calc1-notes-varberg-calculus-c0399-q043
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 8
question_label: '8'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q043.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{3x+\pi}{x^2-3\pi x+2\pi^2}\,dx$

## Hint

Factor $x^2-3\pi x+2\pi^2 = (x-\pi)(x-2\pi)$.

## Solution

$\frac{3x+\pi}{(x-\pi)(x-2\pi)} = -\frac{4}{x-\pi}+\frac{7}{x-2\pi}$, so the integral is $\boxed{-4\ln|x-\pi|+7\ln|x-2\pi|+C}$.
