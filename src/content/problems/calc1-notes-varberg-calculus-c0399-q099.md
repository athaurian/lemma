---
id: calc1-notes-varberg-calculus-c0399-q099
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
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
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q099.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_3^4 \frac{dt}{t-\sqrt{2t}}$

## Hint

Substitute $u = \sqrt{2t}$, so $t = u^2/2$ and $dt = u\,du$.

## Solution

Let $u = \sqrt{2t}$, so $t = u^2/2$, $dt = u\,du$ and $t-\sqrt{2t} = \frac{u^2}{2}-u = \frac{u(u-2)}{2}$. Then $\int \frac{2\,du}{u-2} = 2\ln|u-2|$, evaluated from $u=\sqrt6$ to $u=\sqrt8$: $\boxed{2\ln\frac{\sqrt8-2}{\sqrt6-2}}$.
