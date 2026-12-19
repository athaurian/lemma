---
id: calc1-notes-varberg-calculus-c0399-q052
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 17
question_label: '17'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q052.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^3}{x^2+x-2}\,dx$

## Hint

Divide first, then decompose $\frac{2x}{x^2+x-2}$.

## Solution

Long division: $\frac{x^3}{x^2+x-2} = x-1+\frac{3x-2}{x^2+x-2}$ and $\frac{3x-2}{(x+2)(x-1)} = \frac{8}{3(x+2)}+\frac{1}{3(x-1)}$. Hence the integral is $\boxed{\frac{x^2}{2}-x+\frac{8}{3}\ln|x+2|+\frac{1}{3}\ln|x-1|+C}$.
