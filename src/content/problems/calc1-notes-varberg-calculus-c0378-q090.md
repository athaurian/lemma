---
id: calc1-notes-varberg-calculus-c0378-q090
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 32
question_label: '32'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q090.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\ln x}{\sqrt{x}}\,dx$

## Hint

Parts with $u = \ln x$, $dv = x^{-1/2}dx$.

## Solution

With $u = \ln x$, $dv = x^{-1/2}dx$: $du = dx/x$, $v = 2\sqrt{x}$, so $\int\frac{\ln x}{\sqrt{x}}dx = 2\sqrt{x}\ln x - 2\int\frac{dx}{\sqrt{x}} = \boxed{2\sqrt{x}(\ln x - 2) + C}$.
