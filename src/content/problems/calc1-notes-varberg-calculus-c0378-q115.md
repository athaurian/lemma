---
id: calc1-notes-varberg-calculus-c0378-q115
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 57
question_label: '57'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q115.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^{\alpha}\cos\beta x\,dx = \frac{x^{\alpha}\sin\beta x}{\beta} - \frac{\alpha}{\beta}\int x^{\alpha-1}\sin\beta x\,dx$

## Hint

Parts with $u = x^\alpha$, $dv = \cos\beta x\,dx$.

## Solution

With $u = x^{\alpha}$, $dv = \cos\beta x\,dx$: $du = \alpha x^{\alpha-1}dx$, $v = \frac{\sin\beta x}{\beta}$, which gives the stated formula.
