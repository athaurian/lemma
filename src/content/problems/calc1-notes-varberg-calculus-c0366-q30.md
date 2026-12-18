---
id: "calc1-notes-varberg-calculus-c0366-q30"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 30
question_label: "6.6 Exercise 30"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 21
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 363

---

## Problem

Consider the triangle $T$ of Figure 21.

(a) Show that $\bar{y} = h/3$ (and thus that the centroid of a triangle is at the intersection of the medians).

(b) Find the volume of the solid obtained when $T$ is revolved around $y = k$ (Pappus's Theorem).

## Hint

Put the base of $T$ on the $x$-axis with height $h$. At height $y$ the horizontal width of the triangle is $b(1 - y/h)$.

## Solution

Take the base of $T$ on the $x$-axis, of length $b$, with the third vertex at height $h$. At height $y \in [0,h]$ the horizontal cross-section has length
$$w(y) = b\left(1 - \frac{y}{h}\right)$$
(similar triangles), so $A = \int_0^h w(y)\,dy = \frac{bh}{2}$.

(a) The moment about the $x$-axis is
$$M_x = \int_0^h y\,w(y)\,dy = b\int_0^h \left(y - \frac{y^2}{h}\right)dy = b\left(\frac{h^2}{2} - \frac{h^2}{3}\right) = \frac{bh^2}{6}.$$
Hence
$$\bar{y} = \frac{M_x}{A} = \frac{bh^2/6}{bh/2} = \boxed{\frac{h}{3}}.$$
By symmetry the $\bar x$ of a triangle is the projection of the median intersection, and the centroid is the point where the medians meet, $h/3$ above the base.

(b) Revolving $T$ about the line $y = k$ (with $k \ge h$ so the axis does not cut the triangle), Pappus gives
$$V = 2\pi(k - \bar{y})A = 2\pi\left(k - \frac{h}{3}\right)\frac{bh}{2} = \boxed{\pi bh\left(k - \frac{h}{3}\right)}.$$
