---
id: "calc1-notes-varberg-calculus-c0329-q50"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 23
question_label: "6.2 Exercise 23"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q50.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The base of a solid is the region inside the circle $x^2 + y^2 = 4$. Find the volume of the solid if every cross section by a plane perpendicular to the $x$-axis is a square. Hint: See Examples 5 and 6.

## Hint

At position $x$ the square has side $2y = 2\sqrt{4 - x^2}$.

## Solution

At $x \in [-2,2]$ the base has height $2y = 2\sqrt{4 - x^2}$, which is the side of the square cross section. Thus
$$
V = \int_{-2}^{2} \left(2\sqrt{4 - x^2}\right)^2 dx = 4\int_{-2}^{2}(4 - x^2)\,dx
= 4\left[4x - \frac{x^3}{3}\right]_{-2}^{2} = 4\cdot\frac{32}{3} = \boxed{\frac{128}{3}} \approx 42.7.
$$
The solid fits in a $4\times 4\times 4$ box, so this is plausible.
