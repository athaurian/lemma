---
id: "calc1-notes-varberg-calculus-c0366-q33"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 33
question_label: "6.6 Exercise 33"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q33.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A regular polygon $P$ of $2n$ sides is inscribed in a circle of radius $r$.

(a) Find the volume of the solid obtained when $P$ is revolved about one of its sides.

(b) Check your answer by letting $n \to \infty$.

## Hint

By Pappus, $V = 2\pi d\,A$ where $d$ is the distance from the center to the axis (the apothem) and $A$ is the polygon's area.

## Solution

The $2n$-gon inscribed in a circle of radius $r$ has area
$$A = 2n\cdot\frac{1}{2}r^2\sin\frac{\pi}{n} = nr^2\sin\frac{\pi}{n}.$$
Revolving about one of its sides, the axis is tangent to the circle at distance (apothem) $d = r\cos\frac{\pi}{2n}$ from the center, which is the centroid.

(a) By Pappus,
$$V = 2\pi d\,A = \boxed{2\pi n r^3\sin\frac{\pi}{n}\cos\frac{\pi}{2n}}.$$
(Equivalently $V = 4\pi n r^3 \sin\frac{\pi}{2n}\cos^2\frac{\pi}{2n}$.)

(b) As $n\to\infty$, use $\sin\frac{\pi}{n}\sim \frac{\pi}{n}$ and $\cos\frac{\pi}{2n}\to 1$:
$$V \to 2\pi n r^3\cdot\frac{\pi}{n} = \boxed{2\pi^2 r^3}.$$
This is the volume of a horn torus obtained by revolving a disk of radius $r$ about a tangent line, $2\pi^2r^3$, as it should be.
