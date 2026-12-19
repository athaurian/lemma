---
id: calc1-notes-varberg-calculus-c0378-q008
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 8
question_label: '8'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q008.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{2t^2}{2t^2+1}\,dt$

## Hint

Divide first: $\frac{2t^2}{2t^2+1} = 1 - \frac{1}{2t^2+1}$.

## Solution

$\frac{2t^2}{2t^2+1} = 1 - \frac{1}{2t^2+1}$, so $\int\frac{2t^2}{2t^2+1}\,dt = t - \frac{1}{\sqrt{2}}\arctan(\sqrt{2}\,t) + C = \boxed{t - \frac{\sqrt{2}}{2}\arctan(\sqrt{2}\,t) + C}$.
