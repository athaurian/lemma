---
id: calc1-notes-varberg-calculus-c0378-q137
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 2
question_label: '2'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q137.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sin^4 6x\,dx$

## Hint

Use the half-angle identity twice.

## Solution

$\sin^4 u = \left(\frac{1-\cos 2u}{2}\right)^2 = \frac{3 - 4\cos 2u + \cos 4u}{8}$. With $u = 6x$ and $dx = du/6$, $\int\sin^4 6x\,dx = \boxed{\frac{3x}{8} - \frac{\sin 12x}{24} + \frac{\sin 24x}{192} + C}$.
