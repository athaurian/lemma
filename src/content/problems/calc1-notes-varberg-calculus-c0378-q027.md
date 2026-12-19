---
id: calc1-notes-varberg-calculus-c0378-q027
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 27
question_label: '27'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q027.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\sin x-\cos x}{\sin x}\,dx$

## Hint

Split the fraction.

## Solution

$\frac{\sin x-\cos x}{\sin x} = 1 - \cot x$, so $\int\left(1-\cot x\right)dx = \boxed{x - \ln|\sin x| + C}$.
