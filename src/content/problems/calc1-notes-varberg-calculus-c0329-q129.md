---
id: "calc1-notes-varberg-calculus-c0329-q129"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 36
question_label: "6.4 Exercise 36"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the area of the part of the surface of a sphere of radius $a$ between two parallel planes $h$ units apart $(h < 2a)$ is $2\pi ah$. Thus, show that if a right circular cylinder is circumscribed about a sphere then two planes parallel to the base of the cylinder bound regions of the same area on the sphere and the cylinder.

## Hint

Slice the sphere with planes parallel to the given ones: on the sphere $\sqrt{1 + (y')^2} = a/y$, so the zone area is $2\pi\int a\,dx = 2\pi a \cdot h$.

## Solution

Place the sphere as $x^2 + y^2 = a^2$ and the planes at $x = x_1$ and $x = x_2 = x_1 + h$. On the upper semicircle $y = \sqrt{a^2 - x^2}$ we have $\sqrt{1 + (y')^2} = a/y$, so the zone area is
$$A = 2\pi\int_{x_1}^{x_2} y\cdot\frac{a}{y}\,dx = 2\pi a(x_2 - x_1) = 2\pi ah.$$
A circumscribed right circular cylinder has radius $a$; the part of its lateral surface between the same two planes has area $2\pi a\cdot h$ (circumference times height). Thus the two regions have equal area, for every placement of the pair of parallel planes.
