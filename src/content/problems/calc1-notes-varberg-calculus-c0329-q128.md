---
id: "calc1-notes-varberg-calculus-c0329-q128"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 35
question_label: "6.4 Exercise 35"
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
references:
  - kind: figure
    label: Figure 19
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 354

---

## Problem

If the surface of a cone of slant height $l$ and base radius $r$ is cut along a lateral edge and laid flat, it becomes the sector of a circle of radius $l$ and central angle $\theta$ (see Figure 19).

(a) Show that $\theta = 2\pi r/l$ radians.

(b) Use the formula $\frac12 l^2\theta$ for the area of a sector of radius $l$ and central angle $\theta$ to show that the lateral surface area of a cone is $\pi r l$.

(c) Use the result of part (b) to obtain the formula
$$
A = 2\pi\left(\frac{r_1 + r_2}{2}\right)l
$$
for the lateral area of a frustum of a cone with base radii $r_1$ and $r_2$ and slant height $l$.

## Hint

The sector's arc equals the base circumference; for the frustum, subtract the areas of two cones with proportional radii and slant heights.

## Solution

(a) When the cone is flattened, the sector's arc is the circle of the cone's base, so $l\theta = 2\pi r$ and $\theta = \boxed{\frac{2\pi r}{l}}$ radians.

(b) The sector area is
$$
\frac12 l^2\theta = \frac12 l^2\cdot\frac{2\pi r}{l} = \boxed{\pi r l}.
$$

(c) Extend the frustum to a full cone of slant height $l_2$ and radius $r_2$, cutting off the smaller cone of slant height $l_1$ and radius $r_1$. Then $l = l_2 - l_1$ and, by similarity, $\frac{r_1}{l_1} = \frac{r_2}{l_2} = k$. By part (b),
$$
A = \pi l_2 r_2 - \pi l_1 r_1 = \pi k\left(l_2^2 - l_1^2\right) = \pi k(l_2 - l_1)(l_2 + l_1) = \pi l(r_2 + r_1)
= \boxed{2\pi\left(\frac{r_1 + r_2}{2}\right)l}.
$$
