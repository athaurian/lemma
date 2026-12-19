---
id: calc1-notes-varberg-calculus-c0378-q061
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 3
question_label: '3'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q061.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int t e^{5t+\pi}\,dt$

## Hint

Parts with $u = t$, $dv = e^{5t+\pi} dt$.

## Solution

With $u = t$, $dv = e^{5t+\pi}dt$: $du = dt$, $v = e^{5t+\pi}/5$, so $\int t e^{5t+\pi}dt = \frac{t e^{5t+\pi}}{5} - \frac{1}{5}\int e^{5t+\pi}dt = \boxed{\frac{(5t-1)e^{5t+\pi}}{25} + C}$.
