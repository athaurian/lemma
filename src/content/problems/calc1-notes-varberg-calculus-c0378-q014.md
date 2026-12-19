---
id: calc1-notes-varberg-calculus-c0378-q014
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 14
question_label: '14'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q014.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
audit_notes:
- Recovered on 2026-12-15 from a render of PDF p. 382. Problem 14 prints no limits. The 3/4 superscript in the span dump belongs to problem 16.
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{2x\,dx}{\sqrt{1-x^4}}$

## Hint

Substitute $u = x^2$.

## Solution

Let $u = x^2$, so $du = 2x\,dx$. Then $\int \frac{2x\,dx}{\sqrt{1-x^4}} = \int\frac{du}{\sqrt{1-u^2}} = \arcsin u + C = \boxed{\arcsin(x^2) + C}$.
