---
id: calc1-notes-varberg-calculus-c0378-q091
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 33
question_label: '33'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q091.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x(3x+10)^{49}\,dx$

## Hint

Substitute $u = 3x+10$.

## Solution

Let $u = 3x+10$, so $x = (u-10)/3$ and $dx = du/3$. Then $\frac{1}{9}\int(u-10)u^{49}du = \frac{u^{51}}{459} - \frac{u^{50}}{45} + C = \boxed{\frac{(3x+10)^{51}}{459} - \frac{(3x+10)^{50}}{45} + C}$.
