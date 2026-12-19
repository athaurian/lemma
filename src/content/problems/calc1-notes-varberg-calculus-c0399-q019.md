---
id: calc1-notes-varberg-calculus-c0399-q019
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 19
question_label: '19'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q019.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{3x}{\sqrt{x^2+2x+5}}\,dx$

## Hint

Write $3x = \frac{3}{2}(2x+2)-3$.

## Solution

$\frac{3}{2}\int\frac{2x+2}{\sqrt{x^2+2x+5}}\,dx-3\int\frac{dx}{\sqrt{x^2+2x+5}} = \boxed{3\sqrt{x^2+2x+5}-3\ln\left|x+1+\sqrt{x^2+2x+5}\right|+C}$.
