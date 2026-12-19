---
id: calc1-notes-varberg-calculus-c0378-q085
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 27
question_label: '27'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q085.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{t^7}{(7-3t^4)^{3/2}}\,dt$

## Hint

Substitute $u = 7-3t^4$.

## Solution

Let $u = 7-3t^4$, so $du = -12t^3 dt$ and $t^7 dt = t^4\cdot t^3 dt = \frac{7-u}{3}\cdot\left(-\frac{du}{12}\right)$. Then $\frac{1}{36}\int\frac{7-u}{u^{3/2}}du = \frac{1}{36}\left(-\frac{14}{\sqrt{u}} + 2\sqrt{u}\right) + C = \boxed{\frac{7}{9\sqrt{7-3t^4}} - \frac{\sqrt{7-3t^4}}{18} + C}$.
