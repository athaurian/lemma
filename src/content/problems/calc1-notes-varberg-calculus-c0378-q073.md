---
id: calc1-notes-varberg-calculus-c0378-q073
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 15
question_label: '15'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q073.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\ln x}{x^2}\,dx$

## Hint

Parts with $u = \ln x$, $dv = x^{-2}dx$.

## Solution

With $u = \ln x$, $dv = x^{-2}dx$: $du = dx/x$, $v = -1/x$, so $\int\frac{\ln x}{x^2}dx = -\frac{\ln x}{x} + \int\frac{dx}{x^2} = \boxed{-\frac{\ln x + 1}{x} + C}$.
