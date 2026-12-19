---
id: calc1-notes-varberg-calculus-c0378-q107
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 49
question_label: '49'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q107.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sin x\sin 3x\,dx = -\frac{3}{8}\sin x\cos 3x + \frac{1}{8}\cos x\sin 3x + C$

## Hint

Apply parts with $u = \sin x$, $dv = \sin 3x\,dx$.

## Solution

With $u = \sin x$, $dv = \sin 3x\,dx$: $du = \cos x\,dx$, $v = -\frac{\cos 3x}{3}$, so $I = -\frac{\sin x\cos 3x}{3} + \frac{1}{3}\int\cos x\cos 3x\,dx$. For the second integral use $u = \cos x$, $dv = \cos 3x\,dx$: $I = -\frac{\sin x\cos 3x}{3} + \frac{1}{3}\left(\frac{\cos x\sin 3x}{3} + \frac{1}{3}\int\sin x\sin 3x\,dx\right)$. Solving, $\frac{8}{9}I = -\frac{\sin x\cos 3x}{3} + \frac{\cos x\sin 3x}{9}$, so $I = \boxed{-\frac{3}{8}\sin x\cos 3x + \frac{1}{8}\cos x\sin 3x + C}$.
