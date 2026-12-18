---
id: "calc1-notes-varberg-calculus-c0329-q144"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 16
question_label: "6.5 Exercise 16"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q144.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A cylinder and piston, whose cross-sectional area is $1$ square inch, contain $16$ cubic inches of gas under a pressure of $40$ pounds per square inch. If the pressure and volume of the gas are related adiabatically (i.e., without loss of heat) by the law $pv^{1.4} = c$ (a constant), how much work is done by the piston in compressing the gas to $2$ cubic inches?

## Hint

$c = 40\cdot 16^{1.4}$; $W = \int_2^{16} p\,dv = c\int_2^{16} v^{-1.4}dv$.

## Solution

From $pv^{1.4} = c$ and $p = 40$ at $v = 16$, $c = 40\cdot 16^{1.4}$. The work done by the piston is
$$
W = \int_2^{16} p\,dv = c\int_2^{16}v^{-1.4}\,dv
= c\left[\frac{v^{-0.4}}{-0.4}\right]_2^{16}
= 2.5c\left(2^{-0.4} - 16^{-0.4}\right).
$$
Since $c = 40\cdot 2^{5.6}$, this is
$$
W = 100\left(2^{5.2} - 16\right) = \boxed{1600\left(2^{6/5} - 1\right)} \approx 2075.8 \text{ in-lb} \approx 173 \text{ ft-lb}.
$$
