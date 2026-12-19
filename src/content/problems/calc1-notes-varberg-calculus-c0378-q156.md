---
id: calc1-notes-varberg-calculus-c0378-q156
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 21
question_label: '21'
points: null
language: en
topics:
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q156.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \tan^3 x\,dx$

## Hint

Write $\tan^3 x = \tan x(\sec^2 x - 1)$.

## Solution

$\int\tan^3 x\,dx = \int\tan x\sec^2 x\,dx - \int\tan x\,dx = \boxed{\frac{\tan^2 x}{2} + \ln|\cos x| + C}$.
