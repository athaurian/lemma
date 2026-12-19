---
id: calc1-notes-varberg-calculus-c0378-q070
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 12
question_label: '12'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q070.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \ln(7x^5)\,dx$

## Hint

Simplify the log, then use $\int\ln x\,dx = x\ln x - x$.

## Solution

$\ln(7x^5) = \ln 7 + 5\ln x$, so $\int\ln(7x^5)dx = x\ln 7 + 5(x\ln x - x) + C = \boxed{x(\ln(7x^5) - 5) + C}$.
