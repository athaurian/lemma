---
id: calc1-notes-varberg-calculus-c0378-q010
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 10
question_label: '10'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q010.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^4 \frac{5}{\sqrt{2t+1}}\,dt$

## Hint

Substitute $u = 2t + 1$.

## Solution

Let $u = 2t + 1$, so $du = 2\,dt$. Then $\int \frac{5}{\sqrt{2t+1}}\,dt = \frac{5}{2}\int u^{-1/2}\,du = 5u^{1/2} + C = 5\sqrt{2t+1} + C$. Hence $\left[5\sqrt{2t+1}\right]_0^4 = 5(3 - 1) = \boxed{10}$.
