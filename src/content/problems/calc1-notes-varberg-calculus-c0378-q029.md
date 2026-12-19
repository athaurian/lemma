---
id: calc1-notes-varberg-calculus-c0378-q029
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 29
question_label: '29'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q029.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int e^x\sec(e^x)\,dx$

## Hint

Substitute $u = e^x$.

## Solution

Let $u = e^x$, so $du = e^x\,dx$. Then $\int\sec u\,du = \ln|\sec u + \tan u| + C = \boxed{\ln|\sec(e^x) + \tan(e^x)| + C}$.
