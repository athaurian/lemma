---
id: calc1-notes-varberg-calculus-c0378-q101
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 43
question_label: '43'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q101.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^2\cos x\,dx$

## Hint

Apply parts twice.

## Solution

With $u = x^2$, $dv = \cos x\,dx$: $I = x^2\sin x - 2\int x\sin x\,dx$. Using $\int x\sin x\,dx = -x\cos x+\sin x$, $I = \boxed{x^2\sin x + 2x\cos x - 2\sin x + C}$.
