---
id: calc1-notes-varberg-calculus-c0399-q101
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 12
question_label: '12'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q101.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{2\pi} |\sin 2x|\,dx$

## Hint

$|\sin 2x|$ has period $\pi/2$. Compute one period and multiply by 4.

## Solution

On $[0,\pi/2]$, $|\sin 2x| = \sin 2x$ and $\int_0^{\pi/2}\sin 2x\,dx = 1$. There are four full periods in $[0,2\pi]$, so the integral is $\boxed{4}$.
