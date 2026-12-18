---
id: "calc1-notes-varberg-calculus-c0329-q93"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.3 - Volumes of Solids of Revolution: Shells"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 25
question_label: "6.3 Exercise 25"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q93.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 347)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 11
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 347
  - kind: problem
    label: Problem 24
    id: calc1-notes-varberg-calculus-c0329-q92

---

## Problem

Consider a region of area $S$ on the surface of a sphere of radius $r$. Find the volume of the solid that results when each point of this region is connected to the center of the sphere by a line segment (Figure 11). Hint: Use the method of spherical shells mentioned in Problem 24.

## Hint

At radius $x$, the cone-like solid cuts a region of area $S\left(\frac{x}{r}\right)^2$ on the sphere of radius $x$.

## Solution

The solid is a "cone" over the spherical region with apex at the center. At radius $x$ from the center, the corresponding patch on the sphere of radius $x$ is a scaled copy of the patch of area $S$, with scale factor $x/r$, so its area is $S\frac{x^2}{r^2}$.

Slicing into shells of radius $x$ and thickness $dx$:
$$V = \int_0^r S\frac{x^2}{r^2}\,dx = \frac{S}{r^2}\cdot\frac{r^3}{3} = \boxed{\frac{Sr}{3}}.$$
Check: for the whole sphere $S = 4\pi r^2$, giving $V = \frac{4}{3}\pi r^3$.
