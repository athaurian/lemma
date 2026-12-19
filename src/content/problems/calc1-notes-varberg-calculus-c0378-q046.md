---
id: calc1-notes-varberg-calculus-c0378-q046
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 46
question_label: '46'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q046.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^1 \frac{e^{2x}-e^{-2x}}{e^{2x}+e^{-2x}}\,dx$

## Hint

The numerator is half the derivative of the denominator.

## Solution

Let $u = e^{2x} + e^{-2x}$, so $du = 2(e^{2x}-e^{-2x})\,dx$. Then the integral is $\frac{1}{2}\int\frac{du}{u} = \frac{1}{2}\ln(e^{2x}+e^{-2x}) + C$. Hence $\frac{1}{2}\left[\ln(e^{2x}+e^{-2x})\right]_0^1 = \boxed{\frac{1}{2}\ln\frac{e^2+e^{-2}}{2}}$.
