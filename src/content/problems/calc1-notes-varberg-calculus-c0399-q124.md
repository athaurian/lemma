---
id: calc1-notes-varberg-calculus-c0399-q124
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 35
question_label: '35'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q124.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_1^4 \frac{\sqrt{t}}{1+t}\,dt$

## Hint

Substitute $u = \sqrt t$.

## Solution

With $u = \sqrt t$, $dt = 2u\,du$: $2\int_1^2\frac{u^2}{1+u^2}du = 2\left[u-\arctan u\right]_1^2 = \boxed{2-\arctan 2+\frac{\pi}{2}}$.
