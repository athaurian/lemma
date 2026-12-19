---
id: calc1-notes-varberg-calculus-c0399-q008
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 8
question_label: '8'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q008.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x(1-x^2)^{2/3}\,dx$

## Hint

Substitute $u = 1-x^2$.

## Solution

Let $u = 1-x^2$, so $du = -2x\,dx$. Then $-\frac{1}{2}\int u^{2/3}\,du = -\frac{3}{10}u^{5/3}+C = \boxed{-\frac{3}{10}(1-x^2)^{5/3}+C}$.
