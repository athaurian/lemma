---
id: calc1-notes-varberg-calculus-c0378-q157
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 22
question_label: '22'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q157.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \cot^3 2t\,dt$

## Hint

Write $\cot^3 2t = \cot 2t(\csc^2 2t - 1)$.

## Solution

With $u = \cot 2t$, the first part gives $-\frac{\cot^2 2t}{4}$, and $\int\cot 2t\,dt = \frac{\ln|\sin 2t|}{2}$, so the integral is $\boxed{-\frac{\cot^2 2t}{4} - \frac{\ln|\sin 2t|}{2} + C}$.
