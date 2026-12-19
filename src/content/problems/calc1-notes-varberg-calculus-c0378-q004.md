---
id: calc1-notes-varberg-calculus-c0378-q004
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 4
question_label: '4'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q004.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^1 x\sqrt{1-x^2}\,dx$

## Hint

Substitute $u = 1 - x^2$.

## Solution

Let $u = 1 - x^2$, so $du = -2x\,dx$. Then $\int x\sqrt{1-x^2}\,dx = -\frac{1}{2}\int u^{1/2}\,du = -\frac{u^{3/2}}{3} + C = -\frac{(1-x^2)^{3/2}}{3} + C$. Hence $\left[-\frac{(1-x^2)^{3/2}}{3}\right]_0^1 = \boxed{\frac{1}{3}}$.
