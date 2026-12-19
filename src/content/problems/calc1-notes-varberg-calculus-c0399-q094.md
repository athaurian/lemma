---
id: calc1-notes-varberg-calculus-c0399-q094
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 5
question_label: '5'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q094.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \cos^4 2x\,dx$

## Hint

Use $\cos^2\theta = \frac{1+\cos 2\theta}{2}$ twice.

## Solution

With $u=2x$: $\int\cos^4u\,\frac{du}{2} = \frac{1}{2}\int\left(\frac{3}{8}+\frac{\cos 2u}{2}+\frac{\cos 4u}{8}\right)du = \frac{3u}{16}+\frac{\sin 2u}{8}+\frac{\sin 4u}{64}+C = \boxed{\frac{3x}{8}+\frac{\sin 4x}{8}+\frac{\sin 8x}{64}+C}$.
