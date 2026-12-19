---
id: calc1-notes-varberg-calculus-c0378-q038
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 38
question_label: '38'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q038.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int (t+1)e^{-t^2-2t-5}\,dt$

## Hint

The exponent has derivative $-2(t+1)$.

## Solution

Let $u = -t^2 - 2t - 5$, so $du = -2(t+1)\,dt$. Then $\int(t+1)e^{-t^2-2t-5}\,dt = -\frac{1}{2}\int e^u\,du = \boxed{-\frac{e^{-t^2-2t-5}}{2} + C}$.
