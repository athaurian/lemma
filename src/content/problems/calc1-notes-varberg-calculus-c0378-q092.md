---
id: calc1-notes-varberg-calculus-c0378-q092
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 34
question_label: '34'
points: null
language: en
topics:
- integration-techniques
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q092.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^1 t(t-1)^{12}\,dt$

## Hint

Substitute $u = t-1$.

## Solution

Let $u = t-1$, so $t = u+1$ and $dt = du$. Then $\int_0^1 t(t-1)^{12}dt = \int_{-1}^0 (u+1)u^{12}du = \left[\frac{u^{14}}{14} + \frac{u^{13}}{13}\right]_{-1}^0 = -\frac{1}{14} + \frac{1}{13} = \boxed{\frac{1}{182}}$.
