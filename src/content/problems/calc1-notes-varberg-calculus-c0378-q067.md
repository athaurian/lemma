---
id: calc1-notes-varberg-calculus-c0378-q067
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 9
question_label: '9'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q067.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int t\sqrt{t+1}\,dt$

## Hint

Substitute $u = t+1$, then expand.

## Solution

Let $u = t+1$, so $t = u-1$ and $dt = du$. Then $\int (u-1)u^{1/2}du = \frac{2}{5}u^{5/2} - \frac{2}{3}u^{3/2} + C = \boxed{\frac{2(t+1)^{5/2}}{5} - \frac{2(t+1)^{3/2}}{3} + C}$.
