---
id: calc1-notes-varberg-calculus-c0399-q065
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 30
question_label: '30'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q065.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{dx}{x^4-16}$

## Hint

Factor $x^4-16 = (x^2-4)(x^2+4) = (x-2)(x+2)(x^2+4)$.

## Solution

$\frac{1}{(x^2-4)(x^2+4)} = \frac{1}{32(x-2)}-\frac{1}{32(x+2)}-\frac{1}{8(x^2+4)}$, so the integral is $\boxed{\frac{1}{32}\ln|x-2|-\frac{1}{32}\ln|x+2|-\frac{1}{16}\arctan\frac{x}{2}+C}$.
