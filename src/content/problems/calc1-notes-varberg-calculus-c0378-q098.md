---
id: calc1-notes-varberg-calculus-c0378-q098
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 40
question_label: '40'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q098.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \ln^2(x^{20})\,dx$

## Hint

Write $\ln(x^{20}) = 20\ln x$ and use $\int\ln^2 x\,dx = x(\ln^2x-2\ln x+2)$.

## Solution

$\ln(x^{20}) = 20\ln x$, so the integral is $400\int\ln^2 x\,dx = \boxed{400x(\ln^2 x - 2\ln x + 2) + C}$.
