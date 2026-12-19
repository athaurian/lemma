---
id: calc1-notes-varberg-calculus-c0399-q096
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 7
question_label: '7'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q096.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_1^2 \frac{dx}{x^2+6x+8}$

## Hint

Factor $(x+2)(x+4)$.

## Solution

$\frac{1}{(x+2)(x+4)} = \frac{1}{2}\left(\frac{1}{x+2}-\frac{1}{x+4}\right)$, so the integral is $\left[\frac{1}{2}\ln\frac{x+2}{x+4}\right]_1^2 = \boxed{\frac{1}{2}\ln\frac{10}{9}}$.
