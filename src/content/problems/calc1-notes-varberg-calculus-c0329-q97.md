---
id: calc1-notes-varberg-calculus-c0329-q97
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 4
question_label: 6.4 Exercise 4
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q97.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q96
- calc1-notes-varberg-calculus-c0329-q95
- calc1-notes-varberg-calculus-c0329-q94
- calc1-notes-varberg-calculus-c0329-q100
---

## Problem

$y = \frac{x^4 + 3}{6x}$ between $x = 1$ and $x = 3$.

In Problems 1-8, find the length of the indicated curve.

## Hint

Write $y = \frac{x^3}{6} + \frac{1}{2x}$, so $y' = \frac{x^2}{2} - \frac{1}{2x^2}$ and $1 + (y')^2 = \left(\frac{x^2}{2} + \frac{1}{2x^2}\right)^2$.

## Solution

$y = \frac{x^3}{6} + \frac{1}{2x}$, so $y' = \frac{x^2}{2} - \frac{1}{2x^2}$ and
$$
1 + (y')^2 = 1 + \frac{x^4}{4} - \frac12 + \frac{1}{4x^4}
= \frac{x^4}{4} + \frac12 + \frac{1}{4x^4} = \left(\frac{x^2}{2} + \frac{1}{2x^2}\right)^2.
$$
Therefore
$$
L = \int_1^3\left(\frac{x^2}{2} + \frac{1}{2x^2}\right)dx
= \left[\frac{x^3}{6} - \frac{1}{2x}\right]_1^3 = \left(\frac{9}{2} - \frac16\right) - \left(\frac16 - \frac12\right) = \boxed{\frac{14}{3}} \approx 4.67.
$$
