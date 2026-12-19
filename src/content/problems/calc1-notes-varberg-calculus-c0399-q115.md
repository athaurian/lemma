---
id: calc1-notes-varberg-calculus-c0399-q115
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 26
question_label: '26'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q115.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\operatorname{sech}\sqrt{x}}{\sqrt{x}}\,dx$

## Hint

Substitute $u = \sqrt{x}$.

## Solution

With $u = \sqrt{x}$, $du = \frac{dx}{2\sqrt x}$: $2\int\operatorname{sech}u\,du = 4\arctan(\tanh\frac{u}{2})+C = \boxed{4\arctan\left(\tanh\frac{\sqrt x}{2}\right)+C}$.
