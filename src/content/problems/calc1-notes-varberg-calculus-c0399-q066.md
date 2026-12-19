---
id: calc1-notes-varberg-calculus-c0399-q066
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 31
question_label: '31'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q066.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{dx}{(x-1)^2(x+4)^2}$

## Hint

Decompose into $\frac{A}{x-1}+\frac{B}{(x-1)^2}+\frac{C}{x+4}+\frac{D}{(x+4)^2}$.

## Solution

$\frac{1}{(x-1)^2(x+4)^2} = -\frac{2}{125(x-1)}+\frac{1}{25(x-1)^2}+\frac{2}{125(x+4)}+\frac{1}{25(x+4)^2}$, so the integral is $\boxed{-\frac{2}{125}\ln|x-1|-\frac{1}{25(x-1)}+\frac{2}{125}\ln|x+4|-\frac{1}{25(x+4)}+C}$.
