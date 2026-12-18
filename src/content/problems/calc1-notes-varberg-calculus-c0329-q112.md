---
id: "calc1-notes-varberg-calculus-c0329-q112"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 19
question_label: "6.4 Exercise 19"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q112.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the graph of the four-cusped hypocycloid $x = a\sin^3 t$, $y = a\cos^3 t$, $0 \le t \le 2\pi$, and find its length. Hint: By symmetry, you can quadruple the length of the first quadrant portion.

## Hint

The speed is $3a|\sin t\cos t|$; on the first quadrant use $0 \le t \le \pi/2$.

## Solution

$x' = 3a\sin^2 t\cos t$ and $y' = -3a\cos^2 t\sin t$, so
$$\sqrt{(x')^2 + (y')^2} = 3a|\sin t\cos t| = \frac{3a}{2}|\sin 2t|.$$
By symmetry, the length is four times the first-quadrant arc ($0 \le t \le \pi/2$), where $\sin t\cos t \ge 0$:
$$L = 4\int_0^{\pi/2} 3a\sin t\cos t\,dt = 12a\left[\frac{\sin^2 t}{2}\right]_0^{\pi/2} = 12a\cdot\frac12 = \boxed{6a}.$$
