---
id: calc1-notes-varberg-calculus-c0378-q089
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 31
question_label: '31'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q089.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x\sinh x\,dx$

## Hint

Parts with $u = x$, $dv = \sinh x\,dx$.

## Solution

With $u = x$, $dv = \sinh x\,dx$: $du = dx$, $v = \cosh x$, so $\int x\sinh x\,dx = x\cosh x - \int\cosh x\,dx = \boxed{x\cosh x - \sinh x + C}$.
