---
id: "calc1-notes-varberg-calculus-c0329-q87"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.3 - Volumes of Solids of Revolution: Shells"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 19
question_label: "6.3 Exercise 19"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q87.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 346)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A round hole of radius $a$ is drilled through the center of a solid sphere of radius $b$ (assume that $b > a$). Find the volume of the solid that remains.

## Hint

At distance $x$ from the center the sphere has cross-section radius $\sqrt{b^2 - x^2}$; washers have inner radius $a$ for $|x| \le \sqrt{b^2 - a^2}$.

## Solution

The hole removes the points within distance $a$ of the axis. For $|x| \le c = \sqrt{b^2 - a^2}$ the cross section of the remaining solid is an annulus with outer radius $\sqrt{b^2 - x^2}$ and inner radius $a$:
$$
V = \pi\int_{-c}^{c}\left(b^2 - x^2 - a^2\right)dx
= \pi\int_{-c}^{c}\left(c^2 - x^2\right)dx
= \pi\left[c^2x - \frac{x^3}{3}\right]_{-c}^{c}
= \frac{4\pi c^3}{3} = \boxed{\frac{4}{3}\pi\left(b^2 - a^2\right)^{3/2}}.
$$
Remarkably the answer depends only on the height of the remaining cap-like solid, not separately on $a$ and $b$.
