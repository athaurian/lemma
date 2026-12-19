---
id: calc1-notes-varberg-calculus-c0399-q151
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 6
question_label: '6'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q151.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$y^{\prime}-ay=f(x)$

## Hint

The integrating factor is $e^{-ax}$.

## Solution

Multiply by $e^{-ax}$: $(ye^{-ax})^{\prime} = e^{-ax}f(x)$, so $y = \boxed{e^{ax}\left(\int e^{-ax}f(x)\,dx+C\right)}$.
