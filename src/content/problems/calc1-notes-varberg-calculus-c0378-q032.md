---
id: calc1-notes-varberg-calculus-c0378-q032
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 32
question_label: '32'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q032.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{(6t-1)\sin\sqrt{3t^2-t-1}}{\sqrt{3t^2-t-1}}\,dt$

## Hint

Substitute $u = \sqrt{3t^2-t-1}$.

## Solution

Let $u = \sqrt{3t^2-t-1}$, so $du = \frac{6t-1}{2\sqrt{3t^2-t-1}}\,dt$. Then the integral is $2\int\sin u\,du = \boxed{-2\cos\sqrt{3t^2-t-1} + C}$.
