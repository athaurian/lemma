---
id: calc1-notes-varberg-calculus-c0378-q007
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 7
question_label: '7'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q007.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x}{x^2+4}\,dx$

## Hint

The numerator is half the derivative of the denominator.

## Solution

Let $u = x^2 + 4$, so $du = 2x\,dx$. Then $\int \frac{x}{x^2+4}\,dx = \frac{1}{2}\int\frac{du}{u} = \boxed{\frac{1}{2}\ln(x^2+4) + C}$.
