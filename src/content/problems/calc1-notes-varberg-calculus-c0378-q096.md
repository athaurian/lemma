---
id: calc1-notes-varberg-calculus-c0378-q096
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 38
question_label: '38'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q096.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^5 e^{x^2}\,dx$

## Hint

Substitute $u = x^2$, then apply parts twice.

## Solution

Let $u = x^2$, so $x^5e^{x^2}dx = \frac{1}{2}u^2e^u du$. Then $\int u^2e^u du = (u^2-2u+2)e^u$, so the integral is $\boxed{\frac{(x^4-2x^2+2)e^{x^2}}{2} + C}$.
