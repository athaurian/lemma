---
id: calc1-notes-varberg-calculus-c0378-q140
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 5
question_label: '5'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q140.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{\pi/2} \cos^5 u\,du$

## Hint

Split off one cosine and substitute $s = \sin u$.

## Solution

$\cos^5 u = (1-\sin^2 u)^2\cos u$, so with $s = \sin u$, $\int\cos^5 u\,du = \int(1-s^2)^2 ds = s - \frac{2s^3}{3} + \frac{s^5}{5} + C$. Hence $\left[\sin u - \frac{2\sin^3 u}{3} + \frac{\sin^5 u}{5}\right]_0^{\pi/2} = \boxed{\frac{8}{15}}$.
