---
id: calc1-notes-varberg-calculus-c0378-q117
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 59
question_label: '59'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q117.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int (a^2-x^2)^{\alpha}\,dx = x(a^2-x^2)^{\alpha} + 2\alpha\int x^2(a^2-x^2)^{\alpha-1}\,dx$

## Hint

Parts with $u = (a^2-x^2)^\alpha$, $dv = dx$.

## Solution

With $u = (a^2-x^2)^{\alpha}$ and $dv = dx$: $du = -2\alpha x(a^2-x^2)^{\alpha-1}dx$ and $v = x$, so $\int(a^2-x^2)^{\alpha}dx = x(a^2-x^2)^{\alpha} + 2\alpha\int x^2(a^2-x^2)^{\alpha-1}dx$.
