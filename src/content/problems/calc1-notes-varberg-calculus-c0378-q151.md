---
id: calc1-notes-varberg-calculus-c0378-q151
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 16
question_label: '16'
points: null
language: en
topics:
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q151.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sin 3t\sin t\,dt$

## Hint

Use $\sin A\sin B = \frac{\cos(A-B)-\cos(A+B)}{2}$.

## Solution

$\sin 3t\sin t = \frac{\cos 2t - \cos 4t}{2}$, so the integral is $\boxed{\frac{\sin 2t}{4} - \frac{\sin 4t}{8} + C}$.
