---
id: calc1-notes-varberg-calculus-c0378-q146
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 11
question_label: '11'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q146.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sin^4 3t\cos^4 3t\,dt$

## Hint

Write the integrand as $\frac{1}{16}\sin^4 6t$.

## Solution

$\sin^4 3t\cos^4 3t = \frac{\sin^4 6t}{16}$, so $\frac{1}{16}\int\sin^4 6t\,dt = \frac{1}{16}\left(\frac{3\cdot 6t}{8} - \frac{\sin 12t}{4} + \frac{\sin 24t}{32}\right)/6 = \boxed{\frac{3t}{128} - \frac{\sin 12t}{384} + \frac{\sin 24t}{3072} + C}$.
