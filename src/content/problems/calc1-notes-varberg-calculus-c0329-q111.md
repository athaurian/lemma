---
id: calc1-notes-varberg-calculus-c0329-q111
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 18
question_label: 6.4 Exercise 18
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q111.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q110
- calc1-notes-varberg-calculus-c0329-q109
- calc1-notes-varberg-calculus-c0329-q108
---

## Problem

$x = t\ln t$, $y = t - 1$; $1 \le t \le 3$.

In Problems 15-18, set up a definite integral that gives the arc length of the given curve. Approximate the integral using the Parabolic Rule with $n = 8$.

## Hint

$x' = \ln t + 1$, $y' = 1$.

## Solution

$x' = \ln t + 1$, $y' = 1$, so
$$L = \int_1^3 \sqrt{(\ln t + 1)^2 + 1}\,dt.$$
The Parabolic Rule with $n = 8$ (step $h = 1/4$) gives $L \approx \boxed{3.86962}$, matching the numerical value of the integral to five digits.
