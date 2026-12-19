---
id: calc1-notes-varberg-calculus-c0399-q038
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 3
question_label: '3'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q038.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{3\,dx}{x^2-1}$

## Hint

Factor $x^2-1 = (x-1)(x+1)$.

## Solution

$\frac{3}{x^2-1} = \frac{3}{2(x-1)}-\frac{3}{2(x+1)}$, so the integral is $\frac{3}{2}\ln|x-1|-\frac{3}{2}\ln|x+1|+C = \boxed{\frac{3}{2}\ln\left|\frac{x-1}{x+1}\right|+C}$.
