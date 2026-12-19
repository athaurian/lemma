---
id: calc1-notes-varberg-calculus-c0378-q033
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 33
question_label: '33'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q033.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{t^2\cos(t^3-2)}{\sin^2(t^3-2)}\,dt$

## Hint

Substitute $u = \sin(t^3-2)$.

## Solution

Let $u = \sin(t^3-2)$, so $du = 3t^2\cos(t^3-2)\,dt$. Then $\int\frac{t^2\cos(t^3-2)}{\sin^2(t^3-2)}\,dt = \frac{1}{3}\int u^{-2}\,du = \boxed{-\frac{1}{3\sin(t^3-2)} + C}$.
