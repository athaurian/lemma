---
id: calc1-notes-varberg-calculus-c0378-q159
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 24
question_label: '24'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q159.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \cot^5 2t\,dt$

## Hint

Write $\cot^5 2t = \cot^3 2t(\csc^2 2t - 1)$.

## Solution

With $w = 2t$ and $\int\cot^5 w\,dw = -\frac{\cot^4 w}{4} + \frac{\cot^2 w}{2} + \ln|\sin w|$, the integral is $\boxed{-\frac{\cot^4 2t}{8} + \frac{\cot^2 2t}{4} + \frac{\ln|\sin 2t|}{2} + C}$.
