---
id: calc1-notes-varberg-calculus-c0378-q039
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 39
question_label: '39'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q039.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{y}{\sqrt{16-9y^4}}\,dy$

## Hint

Substitute $u = \frac{3y^2}{4}$ and use the arcsine form.

## Solution

Write $16 - 9y^4 = 16\left(1 - \left(\frac{3y^2}{4}\right)^2\right)$ and let $u = \frac{3y^2}{4}$, so $du = \frac{3y}{2}\,dy$. Then the integral is $\frac{2}{3}\cdot\frac{1}{4}\int\frac{du}{\sqrt{1-u^2}} = \boxed{\frac{\arcsin(3y^2/4)}{6} + C}$.
