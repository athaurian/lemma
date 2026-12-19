---
id: calc1-notes-varberg-calculus-c0378-q145
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 10
question_label: '10'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q145.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sin^{1/2} 2z\cos^3 2z\,dz$

## Hint

Substitute $u = \sin 2z$.

## Solution

$\cos^3 2z = (1-\sin^2 2z)\cos 2z$. With $u = \sin 2z$, $du = 2\cos 2z\,dz$, the integral is $\frac{1}{2}\int u^{1/2}(1-u^2)du = \boxed{\frac{\sin^{3/2}2z}{3} - \frac{\sin^{7/2}2z}{7} + C}$.
