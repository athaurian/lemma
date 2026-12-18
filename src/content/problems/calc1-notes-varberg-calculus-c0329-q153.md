---
id: "calc1-notes-varberg-calculus-c0329-q153"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 31
question_label: "6.5 Exercise 31"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if a vertical dam in the shape of a rectangle is divided in half by means of a diagonal, the total force exerted by the water on one half of the dam is twice that on the other half. Assume the top edge of the dam is even with the surface of the water.

## Hint

Put the top edge at $y=0$ and integrate $\delta y$ over each triangular half; a triangle's width at depth $y$ is proportional to $y$.

## Solution

Let the rectangle have width $w$ and height $h$, with its top edge at the water surface. Put the origin at the top-left corner with $y$ measured downward. The diagonal from $(0,0)$ to $(w,h)$ is $x = \frac{w}{h}y$, and it splits the rectangle into two triangles.

Force is $\delta\int y\,dA$ over each region ($\delta = 62.4$ lb/ft³).

Lower-right triangle (below the diagonal, $x$ from $\frac wh y$ to $w$):
$$
F_1 = \delta\int_0^h y\left(w - \frac{w}{h}y\right)dy
= \delta w\left[\frac{h^2}{2} - \frac{h^2}{3}\right] = \frac{\delta w h^2}{6}.
$$

Upper-left triangle ($x$ from $0$ to $\frac wh y$):
$$
F_2 = \delta\int_0^h y\cdot\frac{w}{h}y\,dy = \frac{\delta w}{h}\cdot\frac{h^3}{3} = \frac{\delta w h^2}{3}.
$$

Thus $F_2 = 2F_1$: the force on the half nearest the surface is twice that on the other half.
