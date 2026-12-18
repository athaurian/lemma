---
id: calc1-notes-varberg-calculus-c0329-q102
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 9
question_label: 6.4 Exercise 9
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q102.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q105
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q105
- calc1-notes-varberg-calculus-c0329-q104
- calc1-notes-varberg-calculus-c0329-q103
---

## Problem

$x = t^3/3$, $y = t^2/2$; $0 \le t \le 1$.

In Problems 9-12, sketch the graph of the given parametric equation and find its length.

## Hint

$x' = t^2$, $y' = t$, so the speed is $t\sqrt{t^2+1}$.

## Solution

$x' = t^2$ and $y' = t$, so
$$
L = \int_0^1 \sqrt{t^4 + t^2}\,dt = \int_0^1 t\sqrt{t^2 + 1}\,dt
= \left[\frac{(t^2+1)^{3/2}}{3}\right]_0^1 = \boxed{\frac{2\sqrt2 - 1}{3}} \approx 0.61.
$$
