---
id: calc1-notes-varberg-calculus-c0329-q96
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 3
question_label: 6.4 Exercise 3
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q96.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q97
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q97
- calc1-notes-varberg-calculus-c0329-q95
- calc1-notes-varberg-calculus-c0329-q94
- calc1-notes-varberg-calculus-c0329-q100
---

## Problem

$y = \left(4 - x^{2/3}\right)^{3/2}$ between $x = 1$ and $x = 8$.

In Problems 1-8, find the length of the indicated curve.

## Hint

$y' = -x^{-1/3}\sqrt{4 - x^{2/3}}$, so $1 + (y')^2 = 4x^{-2/3}$.

## Solution

$y' = \frac32\left(4 - x^{2/3}\right)^{1/2}\cdot\left(-\frac23 x^{-1/3}\right) = -x^{-1/3}\sqrt{4 - x^{2/3}}$, hence
$$1 + (y')^2 = 1 + x^{-2/3}\left(4 - x^{2/3}\right) = 4x^{-2/3},$$
and $\sqrt{1 + (y')^2} = 2x^{-1/3}$ (positive on $[1,8]$). Therefore
$$L = \int_1^8 2x^{-1/3}\,dx = \left[3x^{2/3}\right]_1^8 = 3(4 - 1) = \boxed{9}.$$
