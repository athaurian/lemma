---
id: calc1-notes-varberg-calculus-c0378-q087
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 29
question_label: '29'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q087.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{z^7}{(4-z^4)^2}\,dz$

## Hint

Substitute $u = 4-z^4$.

## Solution

Let $u = 4-z^4$, so $z^4 = 4-u$ and $du = -4z^3 dz$, with $z^7 dz = z^4\cdot z^3 dz = (4-u)\left(-\frac{du}{4}\right)$. Then $-\frac{1}{4}\int\frac{4-u}{u^2}du = -\frac{1}{4}\left(-\frac{4}{u} - \ln|u|\right) + C = \frac{1}{u} + \frac{\ln|u|}{4} + C = \boxed{\frac{1}{4-z^4} + \frac{\ln|4-z^4|}{4} + C}$.
