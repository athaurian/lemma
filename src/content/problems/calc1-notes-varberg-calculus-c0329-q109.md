---
id: calc1-notes-varberg-calculus-c0329-q109
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 16
question_label: 6.4 Exercise 16
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q109.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q111
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q111
- calc1-notes-varberg-calculus-c0329-q110
- calc1-notes-varberg-calculus-c0329-q108
---

## Problem

$x = t^2$, $y = \sqrt{t}$; $1 \le t \le 4$.

In Problems 15-18, set up a definite integral that gives the arc length of the given curve. Approximate the integral using the Parabolic Rule with $n = 8$.

## Hint

Speed: $\sqrt{4t^2 + \frac{1}{4t}}$.

## Solution

$x' = 2t$, $y' = \frac{1}{2\sqrt t}$, so
$$L = \int_1^4 \sqrt{4t^2 + \frac{1}{4t}}\,dt.$$
The Parabolic Rule with $n = 8$ (step $h = 3/8$) gives $L \approx \boxed{15.0467}$; a numerical evaluation of the integral gives $15.0466\ldots$, so the approximation is accurate to four digits.
