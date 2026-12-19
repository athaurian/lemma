---
id: calc1-notes-varberg-calculus-c0378-q051
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 51
question_label: '51'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q051.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x+1}{9x^2+18x+10}\,dx$

## Hint

Rewrite the numerator in terms of the derivative of the denominator.

## Solution

Since $\frac{d}{dx}(9x^2+18x+10) = 18(x+1)$, $\int\frac{x+1}{9x^2+18x+10}\,dx = \boxed{\frac{1}{18}\ln(9x^2+18x+10) + C}$.
