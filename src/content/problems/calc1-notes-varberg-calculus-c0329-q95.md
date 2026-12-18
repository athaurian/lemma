---
id: calc1-notes-varberg-calculus-c0329-q95
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 2
question_label: 6.4 Exercise 2
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q95.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q97
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q97
- calc1-notes-varberg-calculus-c0329-q96
- calc1-notes-varberg-calculus-c0329-q94
- calc1-notes-varberg-calculus-c0329-q100
---

## Problem

$y = \frac{2}{3}(x^2 + 1)^{3/2}$ between $x = 1$ and $x = 2$.

In Problems 1-8, find the length of the indicated curve.

## Hint

$y' = 2x\sqrt{x^2+1}$ and $1 + (y')^2 = (2x^2+1)^2$.

## Solution

$y' = 2x\sqrt{x^2 + 1}$, so
$$1 + (y')^2 = 1 + 4x^2(x^2 + 1) = 4x^4 + 4x^2 + 1 = (2x^2 + 1)^2.$$
Thus
$$L = \int_1^2 (2x^2 + 1)\,dx = \left[\frac{2x^3}{3} + x\right]_1^2 = \frac{22}{3} - \frac53 = \boxed{\frac{17}{3}} \approx 5.67.$$
