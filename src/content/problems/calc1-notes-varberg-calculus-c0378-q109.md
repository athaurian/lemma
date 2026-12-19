---
id: calc1-notes-varberg-calculus-c0378-q109
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 51
question_label: '51'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q109.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int e^{\alpha z}\sin\beta z\,dz = \frac{e^{\alpha z}(\alpha\sin\beta z - \beta\cos\beta z)}{\alpha^2+\beta^2} + C$

## Hint

Apply parts twice with $u = \sin\beta z$ first.

## Solution

With $u = \sin\beta z$, $dv = e^{\alpha z}dz$: $I = \frac{e^{\alpha z}\sin\beta z}{\alpha} - \frac{\beta}{\alpha}\int e^{\alpha z}\cos\beta z\,dz$. Applying parts again to the last integral gives $I = \frac{e^{\alpha z}\sin\beta z}{\alpha} - \frac{\beta e^{\alpha z}\cos\beta z}{\alpha^2} - \frac{\beta^2}{\alpha^2}I$. Hence $I = \boxed{\frac{e^{\alpha z}(\alpha\sin\beta z - \beta\cos\beta z)}{\alpha^2+\beta^2} + C}$.
