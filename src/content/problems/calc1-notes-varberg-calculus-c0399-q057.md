---
id: calc1-notes-varberg-calculus-c0399-q057
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 22
question_label: '22'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q057.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{5x+7}{x^2+4x+4}\,dx$

## Hint

Write $5x+7 = \frac{5}{2}(2x+4)-3$.

## Solution

$\frac{5x+7}{(x+2)^2} = \frac{5}{x+2}-\frac{3}{(x+2)^2}$, so the integral is $\boxed{5\ln|x+2|+\frac{3}{x+2}+C}$.
