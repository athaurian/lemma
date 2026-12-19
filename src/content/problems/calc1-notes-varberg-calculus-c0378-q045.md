---
id: calc1-notes-varberg-calculus-c0378-q045
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 45
question_label: '45'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q045.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{\pi/2} \frac{\sin x}{16+\cos^2 x}\,dx$

## Hint

Substitute $u = \cos x$.

## Solution

Let $u = \cos x$, so $du = -\sin x\,dx$. Then $\int\frac{\sin x}{16+\cos^2 x}\,dx = -\int\frac{du}{16+u^2} = -\frac{1}{4}\arctan\frac{\cos x}{4} + C$. Hence $\left[-\frac{1}{4}\arctan\frac{\cos x}{4}\right]_0^{\pi/2} = \boxed{\frac{1}{4}\arctan\frac{1}{4}}$.
