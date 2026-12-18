---
id: "calc1-notes-varberg-calculus-c0329-q146"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 18
question_label: "6.5 Exercise 18"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q146.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

One cubic foot of gas under a pressure of $80$ pounds per square inch expands adiabatically to $4$ cubic feet according to the law $pv^{1.4} = c$. Find the work done by the gas.

## Hint

Use consistent units: $80$ psi $= 80\cdot 144$ lb/ft², $v_1 = 1$, $v_2 = 4$; $W = \int_1^4 p\,dv$.

## Solution

In pounds per square foot, $p_1 = 80\cdot 144 = 11{,}520$ and $v_1 = 1$. The gas expands from $v = 1$ to $v = 4$:
$$
W = \int_1^4 p\,dv = p_1v_1^{1.4}\int_1^4 v^{-1.4}dv
= 11{,}520\left[\frac{v^{-0.4}}{-0.4}\right]_1^4
= \boxed{28{,}800\left(1 - 4^{-0.4}\right)} \text{ ft-lb}.
$$
With $4^{-0.4} = 2^{-0.8} \approx 0.5743$, this is $W \approx 12{,}259$ ft-lb (about $1.47\times 10^5$ in-lb).
