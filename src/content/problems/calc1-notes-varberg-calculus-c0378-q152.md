---
id: calc1-notes-varberg-calculus-c0378-q152
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 17
question_label: '17'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q152.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x\cos^2 x\sin x\,dx$

## Hint

Parts with $u = x$, $dv = \cos^2 x\sin x\,dx$.

## Solution

With $u = x$, $dv = \cos^2 x\sin x\,dx$: $v = -\frac{\cos^3 x}{3}$, so $I = -\frac{x\cos^3 x}{3} + \frac{1}{3}\int\cos^3 x\,dx = \boxed{-\frac{x\cos^3 x}{3} + \frac{\sin x}{3} - \frac{\sin^3 x}{9} + C}$.
