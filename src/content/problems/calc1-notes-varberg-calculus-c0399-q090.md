---
id: calc1-notes-varberg-calculus-c0399-q090
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 1
question_label: '1'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q090.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int xe^{-5x}\,dx$

## Hint

Integrate by parts with $u = x$, $dv = e^{-5x}dx$.

## Solution

By parts: $u=x$, $dv=e^{-5x}dx$, so $du=dx$, $v=-\frac{1}{5}e^{-5x}$ and $\int xe^{-5x}dx = -\frac{x}{5}e^{-5x}+\frac{1}{5}\int e^{-5x}dx = \boxed{-\frac{x}{5}e^{-5x}-\frac{1}{25}e^{-5x}+C}$.
