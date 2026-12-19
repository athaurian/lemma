---
id: calc1-notes-varberg-calculus-c0378-q093
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 35
question_label: '35'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q093.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x\,2^x\,dx$

## Hint

Parts with $u = x$, $dv = 2^x dx$.

## Solution

With $u = x$, $dv = 2^x dx$: $du = dx$, $v = \frac{2^x}{\ln 2}$, so $\int x 2^x dx = \frac{x2^x}{\ln 2} - \frac{2^x}{(\ln 2)^2} + C = \boxed{\frac{2^x(x\ln 2 - 1)}{(\ln 2)^2} + C}$.
