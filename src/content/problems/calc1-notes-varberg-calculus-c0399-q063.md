---
id: calc1-notes-varberg-calculus-c0399-q063
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 28
question_label: '28'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q063.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{3x+2}{x(x^2+2)+16x}\,dx$

## Hint

The denominator simplifies to $x(x^2+18)$.

## Solution

Since $x(x^2+2)+16x = x(x^2+18)$, decompose $\frac{3x+2}{x(x^2+18)} = \frac{1}{9x}-\frac{x-27}{9(x^2+18)}$. Then the integral is $\boxed{\frac{1}{9}\ln|x|-\frac{1}{18}\ln(x^2+18)+\frac{1}{\sqrt2}\arctan\frac{x}{3\sqrt2}+C}$.
