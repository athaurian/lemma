---
id: calc1-notes-varberg-calculus-c0378-q034
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 34
question_label: '34'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q034.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{1+\cos 2x}{\sin^2 2x}\,dx$

## Hint

Use $1 + \cos 2x = 2\cos^2 x$ and $\sin 2x = 2\sin x\cos x$.

## Solution

$\frac{1+\cos 2x}{\sin^2 2x} = \frac{2\cos^2 x}{4\sin^2 x\cos^2 x} = \frac{1}{2}\csc^2 x$, so $\int\frac{1+\cos 2x}{\sin^2 2x}\,dx = \boxed{-\frac{\cot x}{2} + C}$.
