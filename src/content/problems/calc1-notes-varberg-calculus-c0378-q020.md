---
id: calc1-notes-varberg-calculus-c0378-q020
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 20
question_label: '20'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q020.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\sec^2(\ln x)}{2x}\,dx$

## Hint

Substitute $u = \ln x$.

## Solution

Let $u = \ln x$, so $du = \frac{dx}{x}$. Then $\int\frac{\sec^2(\ln x)}{2x}\,dx = \frac{1}{2}\int\sec^2 u\,du = \boxed{\frac{\tan(\ln x)}{2} + C}$.
