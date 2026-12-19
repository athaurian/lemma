---
id: calc1-notes-varberg-calculus-c0378-q118
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 60
question_label: '60'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q118.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \cos^{\alpha}x\,dx = \frac{\cos^{\alpha-1}x\sin x}{\alpha} + \frac{\alpha-1}{\alpha}\int \cos^{\alpha-2}x\,dx$

## Hint

Parts with $u = \cos^{\alpha-1}x$, $dv = \cos x\,dx$.

## Solution

With $u = \cos^{\alpha-1}x$, $dv = \cos x\,dx$: $du = -(\alpha-1)\cos^{\alpha-2}x\sin x\,dx$, $v = \sin x$, so $I = \cos^{\alpha-1}x\sin x + (\alpha-1)\int\cos^{\alpha-2}x\sin^2 x\,dx$. Replacing $\sin^2 x = 1-\cos^2 x$ and solving for $I$ gives the stated formula.
