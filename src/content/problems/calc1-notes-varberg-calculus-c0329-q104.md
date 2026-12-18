---
id: calc1-notes-varberg-calculus-c0329-q104
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 11
question_label: 6.4 Exercise 11
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q104.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q105
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q105
- calc1-notes-varberg-calculus-c0329-q103
- calc1-notes-varberg-calculus-c0329-q102
---

## Problem

$x = 4\sin t$, $y = 4\cos t - 5$; $0 \le t \le \pi$.

In Problems 9-12, sketch the graph of the given parametric equation and find its length.

## Hint

$x' = 4\cos t$, $y' = -4\sin t$, so the speed is constantly 4.

## Solution

$x' = 4\cos t$, $y' = -4\sin t$, hence $\sqrt{(x')^2 + (y')^2} = 4$ and
$$L = \int_0^\pi 4\,dt = \boxed{4\pi}.$$
Geometrically this is half of the circle of radius 4 centered at $(0,-5)$, whose length is $\pi\cdot 4$.
