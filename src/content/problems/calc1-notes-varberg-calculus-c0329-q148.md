---
id: "calc1-notes-varberg-calculus-c0329-q148"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 20
question_label: "6.5 Exercise 20"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q148.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A $10$-pound monkey hangs at the end of a $20$-foot chain that weighs $\frac12$ pound per foot. How much work does it do in climbing the chain to the top? Assume that the end of the chain is attached to the monkey.

## Hint

At height $y$ the monkey supports its own weight plus the chain still hanging below it, $\frac12(20 - y)$ lb.

## Solution

Let $y$ be the monkey's height above the ground, $0 \le y \le 20$. The chain below the monkey has length $20 - y$, so the monkey must pull with force
$$F(y) = 10 + \frac12(20 - y) = 20 - \frac{y}{2}.$$
Thus
$$W = \int_0^{20}\left(20 - \frac y2\right)dy = \left[20y - \frac{y^2}{4}\right]_0^{20} = 400 - 100 = \boxed{300} \text{ ft-lb}.$$
