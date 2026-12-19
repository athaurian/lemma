---
id: calc1-notes-varberg-calculus-c0399-q067
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 32
question_label: '32'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q067.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^3-8x^2-1}{(x+3)(x^2-4x+5)}\,dx$

## Hint

The numerator has the same degree as the denominator, so divide first. The quadratic is $(x-2)^2+1$.

## Solution

Long division: $\frac{x^3-8x^2-1}{(x+3)(x^2-4x+5)} = 1-\frac{50}{13(x+3)}-\frac{41x-14}{13(x^2-4x+5)}$. Writing $41x-14 = \frac{41}{2}(2x-4)+68$ gives the integral $\boxed{x-\frac{50}{13}\ln|x+3|-\frac{41}{26}\ln(x^2-4x+5)-\frac{68}{13}\arctan(x-2)+C}$.
