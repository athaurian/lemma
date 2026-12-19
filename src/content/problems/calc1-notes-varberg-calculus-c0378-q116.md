---
id: calc1-notes-varberg-calculus-c0378-q116
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 58
question_label: '58'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q116.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int (\ln x)^{\alpha}\,dx = x(\ln x)^{\alpha} - \alpha\int(\ln x)^{\alpha-1}\,dx$

## Hint

Parts with $u = (\ln x)^\alpha$, $dv = dx$.

## Solution

With $u = (\ln x)^{\alpha}$, $dv = dx$: $du = \alpha(\ln x)^{\alpha-1}\frac{dx}{x}$, $v = x$, which gives the stated formula.
