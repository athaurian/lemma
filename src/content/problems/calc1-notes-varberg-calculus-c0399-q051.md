---
id: calc1-notes-varberg-calculus-c0399-q051
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 16
question_label: '16'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q051.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^3-6x^2+11x-6}{4x^3-28x^2+56x-32}\,dx$

## Hint

Factor the numerator and the denominator, both cubics.

## Solution

The denominator is $4(x^3-7x^2+14x-8) = 4(x-1)(x-2)(x-4)$. The numerator is $(x-1)(x-2)(x-3)$. So the integrand is $\frac{x-3}{4(x-4)} = \frac{1}{4}+\frac{1}{4(x-4)}$ and the integral is $\boxed{\frac{x}{4}+\frac{1}{4}\ln|x-4|+C}$.
