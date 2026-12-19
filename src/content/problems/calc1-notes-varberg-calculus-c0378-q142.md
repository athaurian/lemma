---
id: calc1-notes-varberg-calculus-c0378-q142
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 7
question_label: '7'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q142.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sin^5 4x\cos^2 4x\,dx$

## Hint

Save one sine and substitute $u = \cos 4x$.

## Solution

$\sin^5 4x\cos^2 4x = (1-\cos^2 4x)^2\cos^2 4x\sin 4x$. With $u = \cos 4x$, $du = -4\sin 4x\,dx$, the integral is $-\frac{1}{4}\int(1-u^2)^2u^2\,du = -\frac{1}{4}\left(\frac{u^3}{3} - \frac{2u^5}{5} + \frac{u^7}{7}\right) + C = \boxed{-\frac{\cos^3 4x}{12} + \frac{\cos^5 4x}{10} - \frac{\cos^7 4x}{28} + C}$.
