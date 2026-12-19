---
id: calc1-notes-varberg-calculus-c0399-q054
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 19
question_label: '19'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q054.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^4+8x^2+8}{x^3-4x}\,dx$

## Hint

Divide (degree 4 over degree 3), then factor $x(x-2)(x+2)$.

## Solution

Long division: $\frac{x^4+8x^2+8}{x^3-4x} = x+\frac{12x^2+8}{x^3-4x}$ and $\frac{12x^2+8}{x(x-2)(x+2)} = -\frac{2}{x}+\frac{7}{x-2}+\frac{7}{x+2}$. Hence the integral is $\frac{x^2}{2}-2\ln|x|+7\ln|x-2|+7\ln|x+2|+C = \boxed{\frac{x^2}{2}-2\ln|x|+7\ln|x^2-4|+C}$.
