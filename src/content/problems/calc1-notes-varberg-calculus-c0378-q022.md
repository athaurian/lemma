---
id: calc1-notes-varberg-calculus-c0378-q022
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 22
question_label: '22'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q022.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x}{x^4+4}\,dx$

## Hint

Substitute $u = x^2$, then use the arctangent form.

## Solution

Let $u = x^2$, so $du = 2x\,dx$. Then $\int\frac{x}{x^4+4}\,dx = \frac{1}{2}\int\frac{du}{u^2+4} = \boxed{\frac{1}{4}\arctan\frac{x^2}{2} + C}$.
