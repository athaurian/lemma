---
id: calc1-notes-varberg-calculus-c0378-q161
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 26
question_label: '26'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q161.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \tan^{1/2} x\sec^4 x\,dx$

## Hint

Substitute $u = \tan x$ and use $\sec^2 x = 1+\tan^2 x$.

## Solution

With $u = \tan x$, the integral is $\int u^{1/2}(1+u^2)du = \frac{2}{3}u^{3/2} + \frac{2}{7}u^{7/2} + C = \boxed{\frac{2\tan^{3/2}x}{3} + \frac{2\tan^{7/2}x}{7} + C}$.
