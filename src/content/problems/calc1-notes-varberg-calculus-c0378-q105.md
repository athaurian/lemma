---
id: calc1-notes-varberg-calculus-c0378-q105
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 47
question_label: '47'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q105.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int (\ln x)^3\,dx$

## Hint

Parts with $u = \ln^3 x$, $dv = dx$, then use Problem 39's method.

## Solution

With $u = \ln^3 x$, $dv = dx$: $\int\ln^3 x\,dx = x\ln^3 x - 3\int\ln^2 x\,dx = x\ln^3 x - 3x(\ln^2 x - 2\ln x + 2) + C = \boxed{x(\ln^3 x - 3\ln^2 x + 6\ln x - 6) + C}$.
