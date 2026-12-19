---
id: calc1-notes-varberg-calculus-c0378-q147
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 12
question_label: '12'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q147.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \cos^6 u\sin^2 u\,du$

## Hint

Write $\sin^2 u = 1-\cos^2 u$ and use reduction formulas.

## Solution

$\cos^6 u\sin^2 u = \cos^6 u - \cos^8 u$, and the reduction $\int\cos^k u\,du = \frac{\cos^{k-1}u\sin u}{k} + \frac{k-1}{k}\int\cos^{k-2}u\,du$ gives the antiderivative below.
