---
id: calc1-notes-varberg-calculus-c0399-q155
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 10
question_label: '10'
points: null
language: en
topics:
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q155.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\frac{dy}{dx}+2y=x$

## Hint

Integrating factor $e^{2x}$.

## Solution

Multiply by $e^{2x}$: $(ye^{2x})^{\prime} = xe^{2x}$, so $ye^{2x} = \frac{xe^{2x}}{2}-\frac{e^{2x}}{4}+C$ and $y = \boxed{\frac{x}{2}-\frac{1}{4}+Ce^{-2x}}$.
