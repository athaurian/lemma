---
id: calc1-notes-varberg-calculus-c0329-q100
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 7
question_label: 6.4 Exercise 7
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q100.py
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
- calc1-notes-varberg-calculus-c0329-q94
---

## Problem

$y = \cosh x$, between $x = 0$ and $x = 4$.

In Problems 1-8, find the length of the indicated curve.

## Hint

Use $\cosh^2 x - \sinh^2 x = 1$.

## Solution

$y' = \sinh x$, so $\sqrt{1 + (y')^2} = \sqrt{1 + \sinh^2 x} = \cosh x$ and
$$L = \int_0^4 \cosh x\,dx = \boxed{\sinh 4} \approx 27.29.$$
