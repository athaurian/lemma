---
id: calc1-notes-varberg-calculus-c0399-q053
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 18
question_label: '18'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q053.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^3+x^2}{x^2+5x+6}\,dx$

## Hint

Divide first, then decompose the remainder over $(x+2)(x+3)$.

## Solution

Long division: $\frac{x^3+x^2}{x^2+5x+6} = x-4+\frac{14x+24}{(x+2)(x+3)}$ and $\frac{14x+24}{(x+2)(x+3)} = \frac{18}{x+3}-\frac{4}{x+2}$. Hence the integral is $\boxed{\frac{x^2}{2}-4x+18\ln|x+3|-4\ln|x+2|+C}$.
