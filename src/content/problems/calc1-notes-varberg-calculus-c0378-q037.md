---
id: calc1-notes-varberg-calculus-c0378-q037
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 37
question_label: '37'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q037.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{e^{\tan^{-1} 2t}}{1+4t^2}\,dt$

## Hint

Substitute $u = \tan^{-1} 2t$.

## Solution

Let $u = \arctan(2t)$, so $du = \frac{2\,dt}{1+4t^2}$. Then the integral is $\frac{1}{2}\int e^u\,du = \boxed{\frac{e^{\arctan 2t}}{2} + C}$.
