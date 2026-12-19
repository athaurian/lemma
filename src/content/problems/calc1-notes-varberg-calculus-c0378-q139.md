---
id: calc1-notes-varberg-calculus-c0378-q139
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 4
question_label: '4'
points: null
language: en
topics:
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q139.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \cos^3 x\,dx$

## Hint

Save one $\cos x$ and write the rest in terms of $\sin x$.

## Solution

$\cos^3 x = (1-\sin^2 x)\cos x$, so with $u = \sin x$, $\int\cos^3 x\,dx = \boxed{\sin x - \frac{\sin^3 x}{3} + C}$.
