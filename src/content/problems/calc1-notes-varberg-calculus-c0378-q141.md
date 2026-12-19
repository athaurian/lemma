---
id: calc1-notes-varberg-calculus-c0378-q141
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 6
question_label: '6'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q141.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{\pi/2} \sin^6 u\,du$

## Hint

Use the Wallis reduction or the half-angle identity.

## Solution

With $\sin^6 u = \frac{10 - 15\cos 2u + 6\cos 4u - \cos 6u}{32}$, $\int_0^{\pi/2}\sin^6 u\,du = \frac{10}{32}\cdot\frac{\pi}{2} = \boxed{\frac{5\pi}{32}}$ (the cosine terms integrate to zero over a full period).
