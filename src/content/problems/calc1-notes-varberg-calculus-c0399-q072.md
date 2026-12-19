---
id: calc1-notes-varberg-calculus-c0399-q072
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 37
question_label: '37'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q072.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{2x^3+5x^2+16x}{x^5+8x^3+16x}\,dx$

## Hint

Factor the denominator: $x(x^2+4)^2$ and cancel $x$.

## Solution

The integrand is $\frac{2x^2+5x+16}{(x^2+4)^2} = \frac{2}{x^2+4}+\frac{5x}{(x^2+4)^2}+\frac{8}{(x^2+4)^2}$. Using $\int\frac{dx}{(x^2+4)^2} = \frac{x}{8(x^2+4)}+\frac{1}{16}\arctan\frac{x}{2}$, the integral is $\arctan\frac{x}{2}-\frac{5}{2(x^2+4)}+\frac{x}{x^2+4}+\frac{1}{2}\arctan\frac{x}{2}+C = \boxed{\frac{3}{2}\arctan\frac{x}{2}+\frac{2x-5}{2(x^2+4)}+C}$.
