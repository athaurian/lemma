---
id: calc1-notes-varberg-calculus-c0378-q099
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 41
question_label: '41'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q099.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int e^t\cos t\,dt$

## Hint

Apply parts twice and solve for the integral.

## Solution

With $u = e^t$, $dv = \cos t\,dt$: $I = e^t\sin t - \int e^t\sin t\,dt$. Applying parts again to the last integral gives $I = e^t\sin t - \left(-e^t\cos t + \int e^t\cos t\,dt\right) = e^t(\sin t+\cos t) - I$. Hence $I = \boxed{\frac{e^t(\sin t+\cos t)}{2} + C}$.
