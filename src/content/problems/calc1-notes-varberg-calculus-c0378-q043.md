---
id: calc1-notes-varberg-calculus-c0378-q043
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 43
question_label: '43'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q043.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{e^{3t}}{\sqrt{4-e^{6t}}}\,dt$

## Hint

Substitute $u = e^{3t}/2$ and use the arcsine form.

## Solution

Let $u = \frac{e^{3t}}{2}$, so $du = \frac{3e^{3t}}{2}\,dt$, and $\sqrt{4-e^{6t}} = 2\sqrt{1-u^2}$. Then the integral is $\frac{1}{3}\int\frac{du}{\sqrt{1-u^2}} = \boxed{\frac{\arcsin(e^{3t}/2)}{3} + C}$.
