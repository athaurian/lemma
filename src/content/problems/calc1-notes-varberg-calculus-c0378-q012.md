---
id: calc1-notes-varberg-calculus-c0378-q012
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 12
question_label: '12'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q012.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_{-\pi/4}^{9\pi/4} e^{\cos z}\sin z\,dz$

## Hint

Substitute $u = \cos z$.

## Solution

Let $u = \cos z$, so $du = -\sin z\,dz$. Then $\int e^{\cos z}\sin z\,dz = -e^{\cos z} + C$. The endpoints $\cos(-\pi/4) = \cos(9\pi/4) = \frac{\sqrt{2}}{2}$ give $\left[-e^{\cos z}\right]_{-\pi/4}^{9\pi/4} = \boxed{0}$.
