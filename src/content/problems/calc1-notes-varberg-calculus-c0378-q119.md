---
id: calc1-notes-varberg-calculus-c0378-q119
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 61
question_label: '61'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q119.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \cos^{\alpha}\beta x\,dx = \frac{\cos^{\alpha-1}\beta x\sin\beta x}{\alpha\beta} + \frac{\alpha-1}{\alpha}\int \cos^{\alpha-2}\beta x\,dx$

## Hint

Parts with $u = \cos^{\alpha-1}\beta x$, $dv = \cos\beta x\,dx$.

## Solution

With $u = \cos^{\alpha-1}\beta x$, $dv = \cos\beta x\,dx$: $v = \frac{\sin\beta x}{\beta}$, and the same reduction as Problem 60 gives the stated formula.
