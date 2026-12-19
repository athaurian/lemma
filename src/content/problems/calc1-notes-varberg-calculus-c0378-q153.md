---
id: calc1-notes-varberg-calculus-c0378-q153
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 18
question_label: '18'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q153.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x\sin^3 x\cos x\,dx$

## Hint

Parts with $u = x$, $dv = \sin^3 x\cos x\,dx$.

## Solution

With $u = x$, $dv = \sin^3 x\cos x\,dx$: $v = \frac{\sin^4 x}{4}$, so $I = \frac{x\sin^4 x}{4} - \frac{1}{4}\int\sin^4 x\,dx = \boxed{\frac{x\sin^4 x}{4} - \frac{3x}{32} + \frac{\sin 2x}{16} - \frac{\sin 4x}{128} + C}$.
