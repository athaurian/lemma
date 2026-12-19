---
id: calc1-notes-varberg-calculus-c0399-q118
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 29
question_label: '29'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q118.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\cos^2 t\sin t}{2\cos t+1}\,dt$

## Hint

Substitute $u = 2\cos t+1$.

## Solution

With $u = 2\cos t+1$, $\cos t = (u-1)/2$ and $\sin t\,dt = -du/2$: $-\frac{1}{8}\int\frac{(u-1)^2}{u}\,du = -\frac{1}{8}\int\left(u-2+\frac{1}{u}\right)du = -\frac{u^2}{16}+\frac{u}{4}-\frac{1}{8}\ln|u|+C$, which simplifies to $\boxed{\frac{\sin^2 t}{4}+\frac{\cos t}{4}-\frac{1}{8}\ln(2\cos t+1)+C}$.
