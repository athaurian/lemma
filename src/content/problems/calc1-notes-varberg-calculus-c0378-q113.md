---
id: calc1-notes-varberg-calculus-c0378-q113
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 55
question_label: '55'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q113.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^{\alpha}e^{\beta x}\,dx = \frac{x^{\alpha}e^{\beta x}}{\beta} - \frac{\alpha}{\beta}\int x^{\alpha-1}e^{\beta x}\,dx$

## Hint

Parts with $u = x^\alpha$, $dv = e^{\beta x}dx$.

## Solution

With $u = x^{\alpha}$, $dv = e^{\beta x}dx$: $du = \alpha x^{\alpha-1}dx$, $v = \frac{e^{\beta x}}{\beta}$, which gives the stated formula.
