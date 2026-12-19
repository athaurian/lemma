---
id: calc1-notes-varberg-calculus-c0399-q006
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 6
question_label: '6'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q006.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^1 \frac{\sqrt{t}}{t+1}\,dt$

## Hint

Substitute $u = \sqrt{t}$ to get a rational integral.

## Solution

Let $u = \sqrt{t}$, so $dt = 2u\,du$ and $t+1 = u^2+1$. Then $\int_0^1 \frac{2u^2}{u^2+1}\,du = 2\int_0^1\left(1-\frac{1}{u^2+1}\right)du = 2\left[u-\arctan u\right]_0^1 = \boxed{2-\frac{\pi}{2}}$.
