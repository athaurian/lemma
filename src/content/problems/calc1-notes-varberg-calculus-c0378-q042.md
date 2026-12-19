---
id: calc1-notes-varberg-calculus-c0378-q042
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 42
question_label: '42'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q042.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{5}{\sqrt{9-4x^2}}\,dx$

## Hint

Use the arcsine form with $a = 3$ and $u = 2x$.

## Solution

Write $\sqrt{9-4x^2} = 3\sqrt{1-(2x/3)^2}$ and let $u = \frac{2x}{3}$, $du = \frac{2}{3}dx$. Then the integral is $\frac{5}{3}\cdot\frac{3}{2}\int\frac{du}{\sqrt{1-u^2}} = \boxed{\frac{5}{2}\arcsin\frac{2x}{3} + C}$.
