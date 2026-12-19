---
id: calc1-notes-varberg-calculus-c0378-q155
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 20
question_label: '20'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q155.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \cot^6 x\,dx$

## Hint

Write $\cot^6 x = \cot^4 x(\csc^2 x - 1)$ and repeat.

## Solution

Using $\int\cot^k x\,dx = -\frac{\cot^{k-1}x}{k-1} - \int\cot^{k-2}x\,dx$, we get $\boxed{-\frac{\cot^5 x}{5} + \frac{\cot^3 x}{3} - \cot x - x + C}$.
