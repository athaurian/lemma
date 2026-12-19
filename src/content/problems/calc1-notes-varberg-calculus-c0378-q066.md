---
id: calc1-notes-varberg-calculus-c0378-q066
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 8
question_label: '8'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q066.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int (x-\pi)\sin x\,dx$

## Hint

Parts with $u = x-\pi$, $dv = \sin x\,dx$.

## Solution

With $u = x-\pi$, $dv = \sin x\,dx$: $du = dx$, $v = -\cos x$, so $\int(x-\pi)\sin x\,dx = -(x-\pi)\cos x + \int\cos x\,dx = \boxed{-(x-\pi)\cos x + \sin x + C}$.
