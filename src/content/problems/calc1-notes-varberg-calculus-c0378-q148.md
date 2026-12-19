---
id: calc1-notes-varberg-calculus-c0378-q148
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 13
question_label: '13'
points: null
language: en
topics:
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q148.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sin 4y\cos 5y\,dy$

## Hint

Use $\sin A\cos B = \frac{\sin(A+B)+\sin(A-B)}{2}$.

## Solution

$\sin 4y\cos 5y = \frac{\sin 9y - \sin y}{2}$, so the integral is $\boxed{-\frac{\cos 9y}{18} + \frac{\cos y}{2} + C}$.
