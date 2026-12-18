---
id: calc1-notes-varberg-calculus-c0378-q164
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 29
question_label: '29'
points: null
language: en
topics:
- integration-techniques
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q164.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0378-q165
also_appeared_in:
- calc1-notes-varberg-calculus-c0378-q165
---

## Problem

Find $\int_{-\pi}^{\pi} \cos mx\cos nx\,dx$, $m \ne n$; $m,n$ integers.

## Hint

Use the product-to-sum identity.

## Solution

$\cos mx\cos nx = \frac{\cos(m+n)x + \cos(m-n)x}{2}$. Since $m+n$ and $m-n$ are nonzero integers, both cosine terms have period dividing $2\pi$ and integrate to zero over $[-\pi,\pi]$. The value is $\boxed{0}$.
