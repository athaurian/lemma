---
id: "calc1-notes-varberg-calculus-c0366-q18"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 18
question_label: "6.6 Exercise 18"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q18.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 17
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 362

---

## Problem

For the homogeneous lamina shown in Figure 17, find $m$, $M_y$, $M_x$, $\bar{x}$, and $\bar{y}$.

## Hint

Figure 17 shows the lamina with vertices $(0,0),(1,1),(3,1),(3,0)$. Find its area and centroid, then multiply by the density.

## Solution

The lamina is the trapezoid with vertices $(0,0)$, $(1,1)$, $(3,1)$, $(3,0)$. Its area is the area of the triangle $(0,0),(1,1),(1,0)$ plus that of the rectangle $(1,0),(1,1),(3,1),(3,0)$:
$$
A = \frac{1}{2} + 2 = \frac{5}{2}.
$$
The centroid is the area-weighted average of the two centroids:
$$
\bar{x} = \frac{\frac{1}{2}\cdot\frac{2}{3} + 2\cdot 2}{5/2} = \boxed{\frac{26}{15}}, \qquad
\bar{y} = \frac{\frac{1}{2}\cdot\frac{1}{3} + 2\cdot\frac{1}{2}}{5/2} = \boxed{\frac{7}{15}}.
$$
Hence for density $\delta$
$$
m = \boxed{\frac{5\delta}{2}}, \qquad M_y = \boxed{\frac{13\delta}{3}}, \qquad M_x = \boxed{\frac{7\delta}{6}}.
$$
(These agree with $M_y = M_y(R_1) + M_y(R_2) = \delta/3 + 4\delta$ and $M_x = \delta/6 + \delta$.)
