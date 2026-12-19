---
id: calc1-notes-varberg-calculus-c0378-q011
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 11
question_label: '11'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q011.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{\pi/4} \frac{\tan z}{\cos^2 z}\,dz$

## Hint

Note that $\frac{\tan z}{\cos^2 z} = \tan z\,\sec^2 z$ and substitute $u = \tan z$.

## Solution

With $u = \tan z$, $du = \sec^2 z\,dz$. Then $\int \tan z\,\sec^2 z\,dz = \frac{\tan^2 z}{2} + C$. Hence $\left[\frac{\tan^2 z}{2}\right]_0^{\pi/4} = \boxed{\frac{1}{2}}$.
