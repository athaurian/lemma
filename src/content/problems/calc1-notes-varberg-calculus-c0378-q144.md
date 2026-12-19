---
id: calc1-notes-varberg-calculus-c0378-q144
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 9
question_label: '9'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q144.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \cos^3 3u\sin^{-2} 3u\,du$

## Hint

Substitute $s = \sin 3u$.

## Solution

$\cos^3 3u\sin^{-2}3u = (1-\sin^2 3u)\sin^{-2}3u\cos 3u$. With $s = \sin 3u$, $ds = 3\cos 3u\,du$, the integral is $\frac{1}{3}\int(s^{-2}-1)ds = \boxed{-\frac{1}{3\sin 3u} - \frac{\sin 3u}{3} + C}$.
