---
id: calc1-notes-varberg-calculus-c0378-q009
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 9
question_label: '9'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q009.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{25} 6z\sqrt{4+z^2}\,dz$

## Hint

Substitute $u = 4 + z^2$.

## Solution

Let $u = 4 + z^2$, so $du = 2z\,dz$. Then $\int 6z\sqrt{4+z^2}\,dz = 3\int u^{1/2}\,du = 2u^{3/2} + C = 2(4+z^2)^{3/2} + C$. Hence $\left[2(4+z^2)^{3/2}\right]_0^{25} = 2\cdot 629^{3/2} - 16 = \boxed{1258\sqrt{629} - 16}$.
