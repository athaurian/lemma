---
id: calc1-notes-varberg-calculus-c0329-q103
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 10
question_label: 6.4 Exercise 10
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q103.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q105
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q105
- calc1-notes-varberg-calculus-c0329-q104
- calc1-notes-varberg-calculus-c0329-q102
---

## Problem

$x = 3t^2 + 2$, $y = 2t^3 - 1/2$; $1 \le t \le 4$.

In Problems 9-12, sketch the graph of the given parametric equation and find its length.

## Hint

$x' = 6t$, $y' = 6t^2$, so the speed is $6t\sqrt{1+t^2}$.

## Solution

$x' = 6t$, $y' = 6t^2$, hence
$$
L = \int_1^4 6t\sqrt{1+t^2}\,dt = 6\left[\frac{(1+t^2)^{3/2}}{3}\right]_1^4
= 2\left(17\sqrt{17} - 2\sqrt2\right) = \boxed{34\sqrt{17} - 4\sqrt2} \approx 134.6.
$$
