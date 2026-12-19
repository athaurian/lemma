---
id: calc1-notes-varberg-calculus-c0378-q097
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 39
question_label: '39'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q097.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \ln^2 z\,dz$

## Hint

Parts with $u = \ln^2 z$, $dv = dz$.

## Solution

With $u = \ln^2 z$, $dv = dz$: $du = \frac{2\ln z}{z}dz$, $v = z$, so $\int\ln^2 z\,dz = z\ln^2 z - 2\int\ln z\,dz = z\ln^2 z - 2z\ln z + 2z + C = \boxed{z(\ln^2 z - 2\ln z + 2) + C}$.
