---
id: calc1-notes-varberg-calculus-c0399-q120
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 31
question_label: '31'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q120.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{\pi} \frac{\cos^2 x}{1+\sin x}\,dx$

## Hint

Use $\cos^2 x = 1-\sin^2 x$ and simplify.

## Solution

$\frac{\cos^2x}{1+\sin x} = \frac{1-\sin^2x}{1+\sin x} = 1-\sin x$, so the integral is $\left[x+\cos x\right]_0^{\pi} = \boxed{\pi-2}$.
