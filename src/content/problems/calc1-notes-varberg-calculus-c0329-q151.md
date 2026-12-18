---
id: "calc1-notes-varberg-calculus-c0329-q151"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 23
question_label: "6.5 Exercise 23"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q151.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A bucket weighing $100$ pounds is filled with sand weighing $500$ pounds. A crane lifts the bucket from the ground to a point $80$ feet in the air at a rate of $2$ feet per second, but sand simultaneously leaks out through a hole at $3$ pounds per second. Neglecting friction and the weight of the cable, determine how much work is done. Hint: Begin by estimating $\Delta W$, the work required to lift the bucket from $y$ to $y + \Delta y$.

## Hint

The lift takes $40$ s; at height $y$ the elapsed time is $y/2$ s, so the weight is $600 - 3(y/2) = 600 - 1.5y$ lb.

## Solution

At height $y$ feet the elapsed time is $y/2$ seconds, so the sand lost is $3(y/2) = 1.5y$ pounds and the weight of bucket plus sand is
$$
w(y) = 600 - 1.5y \quad \text{(lb)}.
$$
The work done in raising the bucket through $dy$ is $w(y)\,dy$, hence
$$
W = \int_0^{80}(600 - 1.5y)\,dy = \left[600y - 0.75y^2\right]_0^{80}
= 48{,}000 - 4800 = \boxed{43{,}200} \text{ ft-lb}.
$$
