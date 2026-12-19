---
id: calc1-notes-varberg-calculus-c0378-q095
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 37
question_label: '37'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q095.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^2 e^x\,dx$

## Hint

Apply parts twice.

## Solution

First with $u = x^2$, $dv = e^x dx$: $\int x^2e^x dx = x^2e^x - 2\int xe^x dx$. Using $\int xe^x dx = (x-1)e^x$, the result is $x^2e^x - 2(x-1)e^x + C = \boxed{(x^2-2x+2)e^x + C}$.
