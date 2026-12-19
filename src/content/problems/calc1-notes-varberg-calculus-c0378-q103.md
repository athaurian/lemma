---
id: calc1-notes-varberg-calculus-c0378-q103
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 45
question_label: '45'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q103.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sin(\ln x)\,dx$

## Hint

Substitute $x = e^t$ and use the result of Problem 41.

## Solution

Let $x = e^t$, so $dx = e^t dt$ and $\int\sin(\ln x)dx = \int e^t\sin t\,dt = \frac{e^t(\sin t - \cos t)}{2} + C = \boxed{\frac{x(\sin(\ln x)-\cos(\ln x))}{2} + C}$.
