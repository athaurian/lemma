---
id: calc1-notes-varberg-calculus-c0329-q108
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 15
question_label: 6.4 Exercise 15
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q108.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q111
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q111
- calc1-notes-varberg-calculus-c0329-q110
- calc1-notes-varberg-calculus-c0329-q109
---

## Problem

$x = t$, $y = e^{-t}$; $0 \le t \le 2$.

In Problems 15-18, set up a definite integral that gives the arc length of the given curve. Approximate the integral using the Parabolic Rule with $n = 8$.

## Hint

Speed: $\sqrt{1 + e^{-2t}}$.

## Solution

$x' = 1$, $y' = -e^{-t}$, so
$$L = \int_0^2 \sqrt{1 + e^{-2t}}\,dt.$$
The Parabolic Rule with $n = 8$ (step $h = 0.25$) gives $L \approx \boxed{2.2214}$. The exact value is $2.2214\ldots$ (the integrand is smooth), so the approximation is accurate to five digits.
