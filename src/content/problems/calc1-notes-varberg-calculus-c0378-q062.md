---
id: calc1-notes-varberg-calculus-c0378-q062
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 4
question_label: '4'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q062.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int (t+7)e^{2t+3}\,dt$

## Hint

Parts with $u = t+7$, $dv = e^{2t+3} dt$.

## Solution

With $u = t+7$, $dv = e^{2t+3}dt$: $du = dt$, $v = e^{2t+3}/2$, so $\int(t+7)e^{2t+3}dt = \frac{(t+7)e^{2t+3}}{2} - \frac{1}{2}\int e^{2t+3}dt = \boxed{\frac{(2t+13)e^{2t+3}}{4} + C}$.
