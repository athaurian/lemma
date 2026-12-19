---
id: calc1-notes-varberg-calculus-c0378-q077
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 19
question_label: '19'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q077.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int z^3\ln z\,dz$

## Hint

Parts with $u = \ln z$, $dv = z^3 dz$.

## Solution

With $u = \ln z$, $dv = z^3 dz$: $du = dz/z$, $v = z^4/4$, so $\int z^3\ln z\,dz = \frac{z^4\ln z}{4} - \frac{1}{4}\int z^3 dz = \boxed{\frac{z^4(4\ln z - 1)}{16} + C}$.
