---
id: calc1-notes-varberg-calculus-c0399-q049
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 14
question_label: '14'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q049.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{7x^2+2x-3}{(2x-1)(3x+2)(x-3)}\,dx$

## Hint

Decompose into $\frac{A}{2x-1}+\frac{B}{3x+2}+\frac{C}{x-3}$.

## Solution

$\frac{7x^2+2x-3}{(2x-1)(3x+2)(x-3)} = \frac{1}{35(2x-1)}-\frac{1}{7(3x+2)}+\frac{6}{5(x-3)}$, so the integral is $\boxed{\frac{1}{70}\ln|2x-1|-\frac{1}{21}\ln|3x+2|+\frac{6}{5}\ln|x-3|+C}$.
