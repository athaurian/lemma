---
id: "calc1-notes-varberg-calculus-c0329-q154"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 32
question_label: "6.5 Exercise 32"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q154.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the total force exerted by the water on all sides of a cube of edge length $2$ feet if its top is horizontal and $100$ feet below the surface of a lake.

## Hint

Depth of the top face is $100$, of the bottom $102$; a side face spans depths $100$ to $102$ with width $2$.

## Solution

Use $\delta = 62.4$ lb/ft³ and let $y$ be depth.

Top face (pushed down): $F = \delta\cdot 100\cdot 4 = 400\delta$.

Bottom face (pushed up): $F = \delta\cdot 102\cdot 4 = 408\delta$.

Each side face (a $2\times2$ square spanning depths $100$ to $102$):
$$F = \delta\int_{100}^{102} y\cdot 2\,dy = \delta\left[102^2 - 100^2\right] = 404\delta.$$
Four sides: $1616\delta$.

Sum of the magnitudes: $2424\delta = 151{,}257.6$ lb.

If instead one asks for the net force (a vector), the horizontal forces on opposite faces cancel and the vertical parts give $(408 - 400)\delta = 8\delta = 499.2$ lb upward, which is exactly the buoyant force, the weight of the $8$ ft³ of displaced water.

In terms of $\delta$: $\boxed{2424\delta}$ (total magnitude), $\boxed{8\delta}$ (net upward).
