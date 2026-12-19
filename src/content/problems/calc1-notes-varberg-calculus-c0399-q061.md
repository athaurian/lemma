---
id: calc1-notes-varberg-calculus-c0399-q061
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 26
question_label: '26'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q061.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^2+19x+10}{2x^4+5x^3}\,dx$

## Hint

Factor $2x^4+5x^3 = x^3(2x+5)$.

## Solution

$\frac{x^2+19x+10}{x^3(2x+5)} = \frac{2}{2x+5}-\frac{1}{x}+\frac{3}{x^2}+\frac{2}{x^3}$, so the integral is $\boxed{\ln|2x+5|-\ln|x|-\frac{3}{x}-\frac{1}{x^2}+C}$.
