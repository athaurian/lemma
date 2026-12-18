---
id: "calc1-notes-varberg-calculus-c0329-q61"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 34
question_label: "6.2 Exercise 34"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q61.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume of the solid generated when the region in the first quadrant bounded above by $y = 2$ and on the right by $y = -\ln x$ is revolved about the $y$-axis.

## Hint

Rewrite the boundary as $x = e^{-y}$, $0 \le y \le 2$, and use disks.

## Solution

The boundary $y = -\ln x$ is $x = e^{-y}$: at $y = 0$, $x = 1$; at $y = 2$, $x = e^{-2}$. The region is $0 \le x \le e^{-y}$ for $0 \le y \le 2$, so revolving about the $y$-axis gives disks of radius $e^{-y}$:
$$
V = \pi\int_0^2 e^{-2y}\,dy = \pi\left[-\frac{e^{-2y}}{2}\right]_0^2
= \boxed{\frac{\pi}{2}\left(1 - e^{-4}\right)} \approx 1.539.
$$
Most of the region sits near $y = 0$ where the radius is near 1, so a volume near $\pi/2$ is reasonable.
