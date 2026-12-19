---
id: calc1-notes-varberg-calculus-c0378-q078
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 20
question_label: '20'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q078.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int t\arctan t\,dt$

## Hint

Parts with $u = \arctan t$, $dv = t\,dt$.

## Solution

With $u = \arctan t$, $dv = t\,dt$: $du = \frac{dt}{1+t^2}$, $v = t^2/2$, so $\int t\arctan t\,dt = \frac{t^2\arctan t}{2} - \frac{1}{2}\int\frac{t^2}{1+t^2}dt = \boxed{\frac{(t^2+1)\arctan t - t}{2} + C}$.
