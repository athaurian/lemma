---
id: calc1-notes-varberg-calculus-c0378-q003
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 3
question_label: '3'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q003.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^2 x(x^2+1)^5\,dx$

## Hint

Substitute $u = x^2 + 1$.

## Solution

Let $u = x^2 + 1$, so $du = 2x\,dx$. Then $\int x(x^2+1)^5\,dx = \frac{1}{2}\int u^5\,du = \frac{u^6}{12} + C = \frac{(x^2+1)^6}{12} + C$. Hence $\left[\frac{(x^2+1)^6}{12}\right]_0^2 = \frac{5^6 - 1}{12} = \frac{15624}{12} = \boxed{1302}$.
