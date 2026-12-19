---
id: calc1-notes-varberg-calculus-c0378-q158
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 23
question_label: '23'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q158.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \tan^5 2u\,du$

## Hint

Write $\tan^5 2u = \tan^3 2u(\sec^2 2u - 1)$.

## Solution

With $w = 2u$ and $\int\tan^5 w\,dw = \frac{\tan^4 w}{4} - \frac{\tan^2 w}{2} - \ln|\cos w|$, the integral is $\boxed{\frac{\tan^4 2u}{8} - \frac{\tan^2 2u}{4} - \frac{\ln|\cos 2u|}{2} + C}$.
