---
id: calc1-notes-varberg-calculus-c0399-q047
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 12
question_label: '12'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q047.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{5-x}{x^2-x(\pi+4)+4\pi}\,dx$

## Hint

Factor the denominator: $(x-\pi)(x-4)$.

## Solution

$\frac{5-x}{(x-\pi)(x-4)} = \frac{5-\pi}{(\pi-4)(x-\pi)}+\frac{1}{(4-\pi)(x-4)}$, so the integral is $\boxed{\frac{5-\pi}{\pi-4}\ln|x-\pi|+\frac{1}{4-\pi}\ln|x-4|+C}$.
