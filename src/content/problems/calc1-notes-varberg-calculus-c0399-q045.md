---
id: calc1-notes-varberg-calculus-c0399-q045
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 10
question_label: '10'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q045.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{12x^2-x-20}{x^2+x-6}\,dx$

## Hint

The integrand is improper: divide first.

## Solution

Long division gives $12-\frac{13x+52}{x^2+x-6}$ and $\frac{13x+52}{(x+3)(x-2)} = \frac{91}{5(x+3)}-\frac{26}{5(x-2)}$. Hence the integral is $\boxed{12x-\frac{91}{5}\ln|x+3|+\frac{26}{5}\ln|x-2|+C}$.
