---
id: calc1-notes-varberg-calculus-c0399-q137
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 48
question_label: '48'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q137.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q136
- calc1-notes-varberg-calculus-c0399-q135
- calc1-notes-varberg-calculus-c0399-q134
- calc1-notes-varberg-calculus-c0399-q133
- calc1-notes-varberg-calculus-c0399-q132
- calc1-notes-varberg-calculus-c0399-q131
- calc1-notes-varberg-calculus-c0399-q130
---

## Problem

$d(x) = 4\frac{\sin x}{x}$. Find $c$ so that the mass from 0 to $c$ is 1.

## Hint

Solve $4\operatorname{Si}(c) = 1$, where $\operatorname{Si}(c) = \int_0^c\frac{\sin x}{x}dx$.

## Solution

$\int_0^c 4\frac{\sin x}{x}dx = 4\operatorname{Si}(c) = 1$, so $\operatorname{Si}(c) = 0.25$. This has no closed form, and numerically $c\approx \boxed{0.251}$.
