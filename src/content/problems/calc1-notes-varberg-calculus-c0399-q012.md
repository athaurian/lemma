---
id: calc1-notes-varberg-calculus-c0399-q012
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 12
question_label: '12'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q012.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_2^3 \frac{dt}{t^2\sqrt{t^2-1}}$

## Hint

Substitute $t = \sec\theta$.

## Solution

Let $t = \sec\theta$, $dt = \sec\theta\tan\theta\,d\theta$ and $\sqrt{t^2-1} = \tan\theta$ (for $t\ge 2$). Then $\int \cos\theta\,d\theta = \sin\theta+C = \frac{\sqrt{t^2-1}}{t}+C$. Hence the definite integral equals $\boxed{\frac{\sqrt{8}}{3}-\frac{\sqrt{3}}{2}}$.
