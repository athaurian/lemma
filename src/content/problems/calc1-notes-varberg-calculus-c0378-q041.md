---
id: calc1-notes-varberg-calculus-c0378-q041
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 41
question_label: '41'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q041.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^2\sinh x^3\,dx$

## Hint

Substitute $u = x^3$.

## Solution

Let $u = x^3$, so $du = 3x^2\,dx$. Then $\int x^2\sinh x^3\,dx = \frac{1}{3}\int\sinh u\,du = \boxed{\frac{\cosh x^3}{3} + C}$.
