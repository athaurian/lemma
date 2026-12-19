---
id: calc1-notes-varberg-calculus-c0378-q060
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 2
question_label: '2'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q060.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x e^{3x}\,dx$

## Hint

Parts with $u = x$, $dv = e^{3x} dx$.

## Solution

With $u = x$, $dv = e^{3x}dx$: $du = dx$, $v = e^{3x}/3$, so $\int x e^{3x}dx = \frac{x e^{3x}}{3} - \frac{1}{3}\int e^{3x}dx = \boxed{\frac{(3x-1)e^{3x}}{9} + C}$.
