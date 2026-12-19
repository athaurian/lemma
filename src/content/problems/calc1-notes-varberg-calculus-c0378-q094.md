---
id: calc1-notes-varberg-calculus-c0378-q094
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 36
question_label: '36'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q094.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int z a^z\,dz$

## Hint

Parts with $u = z$, $dv = a^z dz$.

## Solution

With $u = z$, $dv = a^z dz$: $du = dz$, $v = \frac{a^z}{\ln a}$, so $\int z a^z dz = \frac{za^z}{\ln a} - \frac{a^z}{(\ln a)^2} + C = \boxed{\frac{a^z(z\ln a - 1)}{(\ln a)^2} + C}$.
