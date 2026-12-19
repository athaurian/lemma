---
id: calc1-notes-varberg-calculus-c0399-q150
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 5
question_label: '5'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q150.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\frac{dy}{dx}-\frac{y}{x}=xe^x$

## Hint

Integrating factor: $e^{\int(-1/x)dx} = 1/x$.

## Solution

Multiply by $1/x$: $\left(\frac{y}{x}\right)^{\prime} = e^x$, so $\frac{y}{x} = e^x+C$ and $y = \boxed{x(e^x+C)}$.
