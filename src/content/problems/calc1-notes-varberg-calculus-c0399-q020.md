---
id: calc1-notes-varberg-calculus-c0399-q020
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 20
question_label: '20'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q020.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{2x-1}{\sqrt{x^2+4x+5}}\,dx$

## Hint

Write $2x-1 = (2x+4)-5$.

## Solution

$\int\frac{2x+4}{\sqrt{x^2+4x+5}}\,dx-5\int\frac{dx}{\sqrt{x^2+4x+5}} = \boxed{2\sqrt{x^2+4x+5}-5\ln\left|x+2+\sqrt{x^2+4x+5}\right|+C}$.
