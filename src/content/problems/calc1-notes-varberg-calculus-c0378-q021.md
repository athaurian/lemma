---
id: calc1-notes-varberg-calculus-c0378-q021
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 21
question_label: '21'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q021.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{6e^x}{\sqrt{1-e^{2x}}}\,dx$

## Hint

Substitute $u = e^x$ and use the arcsine form.

## Solution

Let $u = e^x$, so $du = e^x\,dx$. Then $\int\frac{6e^x}{\sqrt{1-e^{2x}}}\,dx = 6\int\frac{du}{\sqrt{1-u^2}} = \boxed{6\arcsin(e^x) + C}$.
