---
id: calc1-notes-varberg-calculus-c0329-q94
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 1
question_label: 6.4 Exercise 1
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q94.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q97
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q97
- calc1-notes-varberg-calculus-c0329-q96
- calc1-notes-varberg-calculus-c0329-q95
- calc1-notes-varberg-calculus-c0329-q100
---

## Problem

$y = 4x^{3/2}$ between $x = 1/3$ and $x = 5$.

In Problems 1-8, find the length of the indicated curve.

## Hint

$y' = 6x^{1/2}$, so $1 + (y')^2 = 1 + 36x$.

## Solution

$y' = 6x^{1/2}$, hence $1 + (y')^2 = 1 + 36x$ and
$$
L = \int_{1/3}^{5}\sqrt{1 + 36x}\,dx
= \left[\frac{(1 + 36x)^{3/2}}{54}\right]_{1/3}^{5}
= \boxed{\frac{181\sqrt{181} - 13\sqrt{13}}{54}} \approx 44.23.
$$
