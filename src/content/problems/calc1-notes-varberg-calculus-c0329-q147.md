---
id: "calc1-notes-varberg-calculus-c0329-q147"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 19
question_label: "6.5 Exercise 19"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q147.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A cable weighing $2$ pounds per foot is used to haul a $200$-pound load to the top of a shaft that is $500$ feet deep. How much work is done?

## Hint

At depth $y$ the cable hanging below has weight $2y$; work $= \int_0^{500}(200 + 2y)\,dy$.

## Solution

Measure $y$ as the distance the load has been raised, $0 \le y \le 500$. At that moment the hanging cable has length $500 - y$ and weight $2(500 - y)$, so the force to be overcome is $200 + 2(500 - y)$. Hence
$$
W = \int_0^{500}\left[200 + 2(500 - y)\right]dy
= 200\cdot 500 + 2\left[500y - \frac{y^2}{2}\right]_0^{500}
= 100{,}000 + 250{,}000 = \boxed{350{,}000} \text{ ft-lb}.
$$
