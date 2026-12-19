---
id: calc1-notes-varberg-calculus-c0378-q102
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 44
question_label: '44'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q102.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int r^2\sin r\,dr$

## Hint

Apply parts twice.

## Solution

With $u = r^2$, $dv = \sin r\,dr$: $I = -r^2\cos r + 2\int r\cos r\,dr$. Using $\int r\cos r\,dr = r\sin r+\cos r$, $I = \boxed{-r^2\cos r + 2r\sin r + 2\cos r + C}$.
