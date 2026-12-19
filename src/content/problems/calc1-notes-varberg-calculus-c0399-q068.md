---
id: calc1-notes-varberg-calculus-c0399-q068
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 33
question_label: '33'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q068.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{(\sin^3 t-8\sin^2 t-1)\cos t}{(\sin t+3)(\sin^2 t-4\sin t+5)}\,dt$

## Hint

Substitute $u = \sin t$.

## Solution

With $u = \sin t$, $du = \cos t\,dt$ and the integral becomes $\int\frac{u^3-8u^2-1}{(u+3)(u^2-4u+5)}\,du = \int\left(1-\frac{50}{13(u+3)}-\frac{41u-14}{13(u^2-4u+5)}\right)du$. Hence the result is $\boxed{\sin t-\frac{50}{13}\ln|\sin t+3|-\frac{41}{26}\ln(\sin^2 t-4\sin t+5)-\frac{68}{13}\arctan(\sin t-2)+C}$.
