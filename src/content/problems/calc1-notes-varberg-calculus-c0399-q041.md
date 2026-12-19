---
id: calc1-notes-varberg-calculus-c0399-q041
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 6
question_label: '6'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q041.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x-7}{x^2-x-12}\,dx$

## Hint

Factor $x^2-x-12 = (x-4)(x+3)$.

## Solution

$\frac{x-7}{(x-4)(x+3)} = \frac{10}{7(x+3)}-\frac{3}{7(x-4)}$, so the integral is $\boxed{\frac{10}{7}\ln|x+3|-\frac{3}{7}\ln|x-4|+C}$.
