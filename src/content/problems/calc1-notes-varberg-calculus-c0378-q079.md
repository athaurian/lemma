---
id: calc1-notes-varberg-calculus-c0378-q079
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 21
question_label: '21'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q079.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \arctan(1/t)\,dt$

## Hint

Parts with $u = \arctan(1/t)$, $dv = dt$.

## Solution

With $u = \arctan(1/t)$, $dv = dt$: $du = -\frac{dt}{1+t^2}$, $v = t$, so $\int\arctan(1/t)\,dt = \boxed{t\arctan(1/t) + \frac{1}{2}\ln(1+t^2) + C}$.
