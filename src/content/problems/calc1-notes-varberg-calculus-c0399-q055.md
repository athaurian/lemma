---
id: calc1-notes-varberg-calculus-c0399-q055
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 20
question_label: '20'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q055.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^6+4x^3+4}{x^3-4x^2}\,dx$

## Hint

Divide first, then decompose over $x^2(x-4)$.

## Solution

Long division: $\frac{x^6+4x^3+4}{x^3-4x^2} = x^3+4x^2+16x+68+\frac{272x^2+4}{x^3-4x^2}$ and $\frac{272x^2+4}{x^2(x-4)} = -\frac{1}{x^2}-\frac{1}{4x}+\frac{1089}{4(x-4)}$. Hence the integral is $\boxed{\frac{x^4}{4}+\frac{4x^3}{3}+8x^2+68x+\frac{1}{x}-\frac{1}{4}\ln|x|+\frac{1089}{4}\ln|x-4|+C}$.
