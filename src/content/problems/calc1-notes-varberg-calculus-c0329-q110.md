---
id: calc1-notes-varberg-calculus-c0329-q110
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 17
question_label: 6.4 Exercise 17
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q110.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q111
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q111
- calc1-notes-varberg-calculus-c0329-q109
- calc1-notes-varberg-calculus-c0329-q108
---

## Problem

$x = \sin t$, $y = \cos 2t$; $0 \le t \le \pi/2$.

In Problems 15-18, set up a definite integral that gives the arc length of the given curve. Approximate the integral using the Parabolic Rule with $n = 8$.

## Hint

$x' = \cos t$, $y' = -2\sin 2t$.

## Solution

$x' = \cos t$, $y' = -2\sin 2t$, so
$$L = \int_0^{\pi/2}\sqrt{\cos^2 t + 4\sin^2 2t}\,dt.$$
The Parabolic Rule with $n = 8$ (step $h = \pi/16$) gives $L \approx \boxed{2.3241}$; a numerical evaluation gives $2.3234\ldots$, so the approximation is good to three digits.
