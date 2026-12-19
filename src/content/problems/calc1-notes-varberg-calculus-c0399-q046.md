---
id: calc1-notes-varberg-calculus-c0399-q046
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 11
question_label: '11'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q046.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{17x-3}{3x^2+x-2}\,dx$

## Hint

Factor $3x^2+x-2 = (3x-2)(x+1)$.

## Solution

$\frac{17x-3}{(3x-2)(x+1)} = \frac{5}{3x-2}+\frac{4}{x+1}$, so the integral is $\boxed{\frac{5}{3}\ln|3x-2|+4\ln|x+1|+C}$.
