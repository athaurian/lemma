---
id: "calc1-notes-varberg-calculus-c0329-q59"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 32
question_label: "6.2 Exercise 32"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q59.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The base of a solid is the region $R$ bounded by $y = \sqrt{x}$ and $y = x^2$. Each cross section perpendicular to the $x$-axis is a semicircle with diameter extending across $R$. Find the volume of the solid.

## Hint

The diameter is $\sqrt{x} - x^2$, so the semicircle area is $\frac{\pi}{8}\left(\sqrt{x} - x^2\right)^2$.

## Solution

The curves meet at $x = 0, 1$, and $\sqrt{x} \ge x^2$ on $[0,1]$. A semicircle of diameter $d$ has area $\frac{\pi d^2}{8}$, so with $d = \sqrt{x} - x^2$:
$$
V = \frac{\pi}{8}\int_0^1 \left(\sqrt{x} - x^2\right)^2 dx
= \frac{\pi}{8}\int_0^1 \left(x - 2x^{5/2} + x^4\right)dx
= \frac{\pi}{8}\left(\frac12 - \frac{4}{7} + \frac15\right) = \frac{\pi}{8}\cdot\frac{9}{70} = \boxed{\frac{9\pi}{560}} \approx 0.0505.
$$
The diameter is at most $\frac14$, so a small volume is expected.
