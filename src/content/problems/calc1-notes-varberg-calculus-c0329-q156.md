---
id: "calc1-notes-varberg-calculus-c0329-q156"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 35
question_label: "6.5 Exercise 35"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q156.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 361)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 20
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 361

---

## Problem

A conical buoy weighs $m$ pounds and floats with its vertex $V$ down and $h$ feet below the surface of the water (Figure 20). A boat crane lifts the buoy to the deck so that $V$ is $15$ feet above the water surface. How much work is done? Hint: Use Archimedes' Principle, which says that the force required to hold the buoy $y$ feet above its original position ($0 \le y \le h$) is equal to its weight minus the weight of the water displaced by the buoy.

## Hint

Submerged volume shrinks as $(1 - y/h)^3$, so displaced weight is $m(1 - y/h)^3$; after $y = h$ the force is the full weight $m$.

## Solution

While floating, the buoy displaces its own weight, $m$ pounds. At $y$ feet above the floating position the submerged part is a similar cone with linear scale $1 - y/h$, so the displaced weight is $m(1 - y/h)^3$. The force needed is therefore
$$
F(y) = m - m\left(1 - \frac yh\right)^3, \quad 0 \le y \le h,
$$
and beyond $y = h$ (fully out of the water) it is $F = m$ for the remaining $15$ feet. Hence
$$
W = \int_0^h m\left[1 - \left(1 - \frac yh\right)^3\right]dy + 15m
= m\left[h - \frac h4\right] + 15m = \boxed{m\left(\frac{3h}{4} + 15\right)} \text{ ft-lb}.
$$
