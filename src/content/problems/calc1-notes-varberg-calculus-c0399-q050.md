---
id: calc1-notes-varberg-calculus-c0399-q050
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 15
question_label: '15'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q050.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{6x^2+22x-23}{(2x-1)(x^2+x-6)}\,dx$

## Hint

Factor $x^2+x-6 = (x+3)(x-2)$.

## Solution

$\frac{6x^2+22x-23}{(2x-1)(x+3)(x-2)} = \frac{2}{2x-1}+\frac{3}{x-2}-\frac{1}{x+3}$, so the integral is $\boxed{\ln|2x-1|+3\ln|x-2|-\ln|x+3|+C}$.
