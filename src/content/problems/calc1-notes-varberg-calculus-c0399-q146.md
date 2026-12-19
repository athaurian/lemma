---
id: calc1-notes-varberg-calculus-c0399-q146
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 1
question_label: '1'
points: null
language: en
topics:
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q146.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\frac{dy}{dx}+y=e^{-x}$

## Hint

The equation is already in standard form: the integrating factor is $e^{\int 1\,dx} = e^x$.

## Solution

Multiply by $e^x$: $(ye^x)^{\prime} = 1$, so $ye^x = x+C$ and $y = \boxed{e^{-x}(x+C)}$.
