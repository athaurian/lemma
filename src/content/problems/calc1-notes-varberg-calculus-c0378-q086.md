---
id: calc1-notes-varberg-calculus-c0378-q086
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 28
question_label: '28'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q086.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^3\sqrt{4-x^2}\,dx$

## Hint

Substitute $u = 4-x^2$.

## Solution

Let $u = 4-x^2$, so $x^2 = 4-u$ and $du = -2x\,dx$, with $x^3 dx = x^2\cdot x\,dx = (4-u)\left(-\frac{du}{2}\right)$. Then $-\frac{1}{2}\int(4-u)u^{1/2}du = -\frac{4}{3}u^{3/2} + \frac{1}{5}u^{5/2} + C = \boxed{-\frac{4(4-x^2)^{3/2}}{3} + \frac{(4-x^2)^{5/2}}{5} + C}$.
