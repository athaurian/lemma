---
id: calc1-notes-varberg-calculus-c0378-q023
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 23
question_label: '23'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q023.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{3e^{2x}}{\sqrt{1-e^{2x}}}\,dx$

## Hint

Substitute $u = 1 - e^{2x}$.

## Solution

Let $u = 1 - e^{2x}$, so $du = -2e^{2x}\,dx$. Then $\int\frac{3e^{2x}}{\sqrt{1-e^{2x}}}\,dx = -\frac{3}{2}\int u^{-1/2}\,du = \boxed{-3\sqrt{1-e^{2x}} + C}$.
