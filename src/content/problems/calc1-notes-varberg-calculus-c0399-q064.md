---
id: calc1-notes-varberg-calculus-c0399-q064
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 29
question_label: '29'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q064.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{2x^2-3x-36}{(2x-1)(x^2+9)}\,dx$

## Hint

Decompose into $\frac{A}{2x-1}+\frac{Bx+C}{x^2+9}$.

## Solution

$\frac{2x^2-3x-36}{(2x-1)(x^2+9)} = \frac{-4}{2x-1}+\frac{3x}{x^2+9}$, so the integral is $\boxed{-2\ln|2x-1|+\frac{3}{2}\ln(x^2+9)+C}$.
