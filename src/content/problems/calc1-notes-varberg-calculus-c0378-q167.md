---
id: calc1-notes-varberg-calculus-c0378-q167
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 32
question_label: '32'
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q167.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q027
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q027
---

## Problem

The region bounded by $y = \sin^2(x^2)$, $y = 0$, and $x = \sqrt{\pi/2}$ is revolved about the $y$-axis. Find the volume of the resulting solid.

## Hint

Shells: $V = 2\pi\int_0^{\sqrt{\pi/2}} x\sin^2(x^2)\,dx$, then substitute $u = x^2$.

## Solution

$V = 2\pi\int_0^{\sqrt{\pi/2}}x\sin^2(x^2)dx = \pi\int_0^{\pi/2}\sin^2 u\,du = \boxed{\frac{\pi^2}{4}}$.
