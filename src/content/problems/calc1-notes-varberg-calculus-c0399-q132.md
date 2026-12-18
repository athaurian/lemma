---
id: calc1-notes-varberg-calculus-c0399-q132
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 43
question_label: '43'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q132.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q137
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q137
- calc1-notes-varberg-calculus-c0399-q136
- calc1-notes-varberg-calculus-c0399-q135
- calc1-notes-varberg-calculus-c0399-q134
- calc1-notes-varberg-calculus-c0399-q133
- calc1-notes-varberg-calculus-c0399-q131
- calc1-notes-varberg-calculus-c0399-q130
---

## Problem

$d(x) = \ln(x+1)$. Find $c$ so that the mass from 0 to $c$ is 1.

## Hint

Solve $(c+1)\ln(c+1)-c = 1$ numerically.

## Solution

$\int_0^c\ln(x+1)\,dx = (c+1)\ln(c+1)-c = 1$. This has no closed form, and solving numerically gives $c\approx \boxed{1.715}$.
