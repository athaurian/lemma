---
id: calc1-notes-varberg-calculus-c0399-q119
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 30
question_label: '30'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q119.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{dx}{(9+x^2)^{3/2}}$

## Hint

Substitute $x = 3\tan\theta$.

## Solution

With $x = 3\tan\theta$, $dx = 3\sec^2\theta\,d\theta$ and $(9+x^2)^{3/2} = 27\sec^3\theta$: $\frac{1}{9}\int\cos\theta\,d\theta = \frac{\sin\theta}{9}+C = \boxed{\frac{x}{9\sqrt{9+x^2}}+C}$.
