---
id: calc1-notes-varberg-calculus-c0378-q108
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 50
question_label: '50'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q108.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \cos 5x\sin 7x\,dx = -\frac{7}{24}\cos 5x\cos 7x - \frac{5}{24}\sin 5x\sin 7x + C$

## Hint

Apply parts twice with $u = \cos 5x$ first.

## Solution

With $u = \cos 5x$, $dv = \sin 7x\,dx$: $I = -\frac{\cos 5x\cos 7x}{7} - \frac{5}{7}\int\sin 5x\cos 7x\,dx$. For the second integral use $u = \sin 5x$, $dv = \cos 7x\,dx$: $I = -\frac{\cos 5x\cos 7x}{7} - \frac{5}{7}\left(\frac{\sin 5x\sin 7x}{7} - \frac{5}{7}\int\cos 5x\sin 7x\,dx\right)$. Solving, $\frac{24}{49}I = -\frac{\cos 5x\cos 7x}{7} - \frac{5\sin 5x\sin 7x}{49}$, hence $I = \boxed{-\frac{7}{24}\cos 5x\cos 7x - \frac{5}{24}\sin 5x\sin 7x + C}$.
