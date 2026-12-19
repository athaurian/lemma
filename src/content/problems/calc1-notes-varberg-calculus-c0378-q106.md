---
id: calc1-notes-varberg-calculus-c0378-q106
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 48
question_label: '48'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q106.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int (\ln x)^4\,dx$

## Hint

Parts with $u = \ln^4 x$, $dv = dx$, then use Problem 47.

## Solution

With $u = \ln^4 x$, $dv = dx$: $\int\ln^4 x\,dx = x\ln^4 x - 4\int\ln^3 x\,dx = x\ln^4 x - 4x(\ln^3 x - 3\ln^2 x + 6\ln x - 6) + C = \boxed{x(\ln^4 x - 4\ln^3 x + 12\ln^2 x - 24\ln x + 24) + C}$.
