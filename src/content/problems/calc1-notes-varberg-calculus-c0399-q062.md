---
id: calc1-notes-varberg-calculus-c0399-q062
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 27
question_label: '27'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q062.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{2x^2+x-8}{x^3+4x}\,dx$

## Hint

Factor $x^3+4x = x(x^2+4)$ and decompose into $\frac{A}{x}+\frac{Bx+C}{x^2+4}$.

## Solution

$\frac{2x^2+x-8}{x(x^2+4)} = -\frac{2}{x}+\frac{4x+1}{x^2+4}$, so the integral is $\boxed{-2\ln|x|+2\ln(x^2+4)+\frac{1}{2}\arctan\frac{x}{2}+C}$.
