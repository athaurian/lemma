---
id: calc1-notes-varberg-calculus-c0399-q011
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 11
question_label: '11'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q011.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{dx}{(x^2+4)^{3/2}}$

## Hint

Substitute $x = 2\tan\theta$.

## Solution

Let $x = 2\tan\theta$, $dx = 2\sec^2\theta\,d\theta$ and $(x^2+4)^{3/2} = 8\sec^3\theta$. Then $\frac{1}{4}\int\cos\theta\,d\theta = \frac{\sin\theta}{4}+C = \boxed{\frac{x}{4\sqrt{x^2+4}}+C}$.
