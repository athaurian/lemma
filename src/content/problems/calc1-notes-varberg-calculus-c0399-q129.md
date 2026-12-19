---
id: calc1-notes-varberg-calculus-c0399-q129
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 40
question_label: '40'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q129.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_1^3 \frac{du}{u\sqrt{2u-1}}$

## Hint

Substitute $v = \sqrt{2u-1}$.

## Solution

With $v = \sqrt{2u-1}$, $u = (v^2+1)/2$ and $du = v\,dv$: $\int\frac{2\,dv}{v^2+1} = 2\arctan v$. From $u=1$ ($v=1$) to $u=3$ ($v=\sqrt5$): $\boxed{2\arctan\sqrt5-\frac{\pi}{2}}$.
