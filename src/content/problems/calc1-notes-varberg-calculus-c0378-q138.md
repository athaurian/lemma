---
id: calc1-notes-varberg-calculus-c0378-q138
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 3
question_label: '3'
points: null
language: en
topics:
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q138.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sin^3 x\,dx$

## Hint

Save one $\sin x$ and write the rest in terms of $\cos x$.

## Solution

$\sin^3 x = (1-\cos^2 x)\sin x$, so with $u = \cos x$, $\int\sin^3 x\,dx = -\int(1-u^2)du = \boxed{\frac{\cos^3 x}{3} - \cos x + C}$.
