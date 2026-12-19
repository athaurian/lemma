---
id: calc1-notes-varberg-calculus-c0378-q035
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 35
question_label: '35'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q035.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{t^2\cos^2(t^3-2)}{\sin^2(t^3-2)}\,dt$

## Hint

Substitute $u = t^3-2$ and use $\cot^2 u = \csc^2 u - 1$.

## Solution

Let $u = t^3 - 2$, so $du = 3t^2\,dt$. Then $\frac{1}{3}\int\cot^2 u\,du = \frac{1}{3}\int(\csc^2 u - 1)\,du = -\frac{\cot u}{3} - \frac{u}{3} + C = \boxed{-\frac{\cot(t^3-2)}{3} - \frac{t^3}{3} + C}$.
