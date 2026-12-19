---
id: calc1-notes-varberg-calculus-c0399-q024
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 24
question_label: '24'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q024.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x}{\sqrt{4x-x^2}}\,dx$

## Hint

Write $x = -(4-2x)/2+2$.

## Solution

Since $\frac{d}{dx}(4x-x^2) = 4-2x$, write $x = -\frac{1}{2}(4-2x)+2$. Then $-\frac{1}{2}\int\frac{4-2x}{\sqrt{4x-x^2}}\,dx+2\int\frac{dx}{\sqrt{4-(x-2)^2}} = \boxed{-\sqrt{4x-x^2}+2\arcsin\frac{x-2}{2}+C}$.
