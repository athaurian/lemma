---
id: "calc1-notes-varberg-calculus-c0329-q67"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 40
question_label: "6.2 Exercise 40"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q67.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 341)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(The Water Clock) A water tank is obtained by revolving the curve $y = kx^4$, $k > 0$, about the $y$-axis.

(a) Find $V(y)$, the volume of water in the tank as a function of its depth $y$.

(b) Water drains through a small hole according to Torricelli's Law $A\frac{dV}{dt} = -m\sqrt{y}$. Show that the water level falls at a constant rate.

## Hint

Invert the curve: $x^2 = \sqrt{y/k}$; then (b) differentiates $V(y)$ with respect to time.

## Solution

(a) The horizontal cross section at height $u$ is a disk of radius $x = (u/k)^{1/4}$, so
$$
V(y) = \pi\int_0^y \sqrt{\frac{u}{k}}\,du = \frac{\pi}{\sqrt{k}}\cdot\frac{2}{3}y^{3/2} = \boxed{\frac{2\pi}{3\sqrt{k}}y^{3/2}}.
$$

(b) By the chain rule, $\frac{dV}{dt} = V'(y)\frac{dy}{dt} = \frac{\pi}{\sqrt{k}}\sqrt{y}\,\frac{dy}{dt}$. Torricelli's Law gives
$$
\frac{\pi}{\sqrt{k}}\sqrt{y}\,\frac{dy}{dt} = -m\sqrt{y}
\quad\Longrightarrow\quad \frac{dy}{dt} = \boxed{-\frac{m\sqrt{k}}{A\pi}},
$$
which is constant: the water level falls at a constant rate (this is why such a shape was used for water clocks).
