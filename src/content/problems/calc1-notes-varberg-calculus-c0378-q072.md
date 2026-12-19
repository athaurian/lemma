---
id: calc1-notes-varberg-calculus-c0378-q072
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 14
question_label: '14'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q072.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \arctan 5x\,dx$

## Hint

Parts with $u = \arctan 5x$, $dv = dx$.

## Solution

With $u = \arctan 5x$, $dv = dx$: $du = \frac{5\,dx}{1+25x^2}$, $v = x$, so $\int\arctan 5x\,dx = \boxed{x\arctan 5x - \frac{1}{10}\ln(1+25x^2) + C}$.
