---
id: calc1-notes-varberg-calculus-c0378-q025
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 25
question_label: '25'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q025.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^1 t\,3^{t^2}\,dt$

## Hint

Substitute $u = t^2$.

## Solution

Let $u = t^2$, so $du = 2t\,dt$. Then $\int t\,3^{t^2}\,dt = \frac{1}{2}\int 3^u\,du = \frac{3^{t^2}}{2\ln 3} + C$. Hence $\left[\frac{3^{t^2}}{2\ln 3}\right]_0^1 = \frac{3-1}{2\ln 3} = \boxed{\frac{1}{\ln 3}}$.
