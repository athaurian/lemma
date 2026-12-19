---
id: calc1-notes-varberg-calculus-c0399-q037
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 2
question_label: '2'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q037.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{dx}{x^2+3x}$

## Hint

Factor $x^2+3x = x(x+3)$.

## Solution

$\frac{1}{x(x+3)} = \frac{1}{3x}-\frac{1}{3(x+3)}$, so the integral is $\frac{1}{3}\ln|x|-\frac{1}{3}\ln|x+3|+C = \boxed{\frac{1}{3}\ln\left|\frac{x}{x+3}\right|+C}$.
