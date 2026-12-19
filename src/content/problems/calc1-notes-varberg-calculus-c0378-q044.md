---
id: calc1-notes-varberg-calculus-c0378-q044
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 44
question_label: '44'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q044.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{dt}{2t\sqrt{4t^2-1}}$

## Hint

Substitute $u = 2t$ and use the arcsecant form.

## Solution

Let $u = 2t$, so $du = 2\,dt$. Then $\int\frac{dt}{2t\sqrt{4t^2-1}} = \frac{1}{2}\int\frac{du}{u\sqrt{u^2-1}} = \boxed{\frac{\sec^{-1}(2t)}{2} + C}$.
