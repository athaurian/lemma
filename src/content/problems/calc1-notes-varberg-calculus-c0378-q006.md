---
id: calc1-notes-varberg-calculus-c0378-q006
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 6
question_label: '6'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q006.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{e^x}{2+e^x}\,dx$

## Hint

Substitute $u = 2 + e^x$.

## Solution

Let $u = 2 + e^x$, so $du = e^x\,dx$. Then $\int \frac{e^x}{2+e^x}\,dx = \int \frac{du}{u} = \boxed{\ln(2+e^x) + C}$.
