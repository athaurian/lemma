---
id: calc1-notes-varberg-calculus-c0378-q053
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 53
question_label: '53'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q053.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{dt}{t\sqrt{2t^2-9}}$

## Hint

Substitute $u = \sqrt{2}\,t/3$ and use the arcsecant form.

## Solution

Write $\sqrt{2t^2-9} = \sqrt{2}\sqrt{t^2-9/2}$ and let $u = \frac{\sqrt{2}\,t}{3}$, so $du = \frac{\sqrt{2}}{3}dt$. Then the integral is $\frac{1}{3}\int\frac{du}{u\sqrt{u^2-1}} = \boxed{\frac{\sec^{-1}(\sqrt{2}\,t/3)}{3} + C}$.
