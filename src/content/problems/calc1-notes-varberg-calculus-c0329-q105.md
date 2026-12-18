---
id: calc1-notes-varberg-calculus-c0329-q105
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 12
question_label: 6.4 Exercise 12
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q105.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q104
- calc1-notes-varberg-calculus-c0329-q103
- calc1-notes-varberg-calculus-c0329-q102
---

## Problem

$x = \sqrt5\sin 2t - 2$, $y = \sqrt5\cos 2t - \sqrt3$; $0 \le t \le \pi/4$.

In Problems 9-12, sketch the graph of the given parametric equation and find its length.

## Hint

$x' = 2\sqrt5\cos 2t$, $y' = -2\sqrt5\sin 2t$, so the speed is $2\sqrt5$.

## Solution

$x' = 2\sqrt5\cos 2t$ and $y' = -2\sqrt5\sin 2t$, hence the speed is $2\sqrt5$ and
$$L = \int_0^{\pi/4} 2\sqrt5\,dt = \boxed{\frac{\sqrt5\,\pi}{2}} \approx 3.51.$$
The curve is the circle of radius $\sqrt5$ centered at $(-2,-\sqrt3)$, traversed once as $2t$ runs from $0$ to $\pi/2$ (a quarter turn).
