---
id: calc1-notes-varberg-calculus-c0378-q036
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 36
question_label: '36'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q036.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\csc^2 2t}{\sqrt{1+\cot 2t}}\,dt$

## Hint

Substitute $u = 1 + \cot 2t$.

## Solution

Let $u = 1 + \cot 2t$, so $du = -2\csc^2 2t\,dt$. Then $\int\frac{\csc^2 2t}{\sqrt{1+\cot 2t}}\,dt = -\frac{1}{2}\int u^{-1/2}\,du = \boxed{-\sqrt{1+\cot 2t} + C}$.
