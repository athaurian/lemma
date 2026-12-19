---
id: calc1-notes-varberg-calculus-c0378-q160
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 25
question_label: '25'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q160.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \tan^{-3} x\sec^4 x\,dx$

## Hint

Substitute $u = \tan x$ and use $\sec^2 x = 1+\tan^2 x$.

## Solution

With $u = \tan x$, $du = \sec^2 x\,dx$ and $\sec^2 x = 1+u^2$, so the integral is $\int u^{-3}(1+u^2)du = -\frac{1}{2u^2} + \ln|u| + C = \boxed{-\frac{\cot^2 x}{2} + \ln|\tan x| + C}$.
