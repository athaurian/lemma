---
id: calc1-notes-varberg-calculus-c0399-q010
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 10
question_label: '10'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q010.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^2\,dx}{\sqrt{16-x^2}}$

## Hint

Substitute $x = 4\sin\theta$.

## Solution

Let $x = 4\sin\theta$, $dx = 4\cos\theta\,d\theta$ and $\sqrt{16-x^2} = 4\cos\theta$. Then $\int 16\sin^2\theta\,d\theta = 8\theta-4\sin 2\theta+C = \boxed{8\arcsin\frac{x}{4}-\frac{x}{2}\sqrt{16-x^2}+C}$.
