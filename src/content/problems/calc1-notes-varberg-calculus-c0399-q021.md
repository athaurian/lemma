---
id: calc1-notes-varberg-calculus-c0399-q021
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 21
question_label: '21'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q021.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sqrt{25-4x-x^2}\,dx$

## Hint

Complete the square: $25-4x-x^2 = 29-(x+2)^2$.

## Solution

With $u = x+2$, $\int\sqrt{29-u^2}\,du = \frac{u}{2}\sqrt{29-u^2}+\frac{29}{2}\arcsin\frac{u}{\sqrt{29}}+C = \boxed{\frac{x+2}{2}\sqrt{25-4x-x^2}+\frac{29}{2}\arcsin\frac{x+2}{\sqrt{29}}+C}$.
