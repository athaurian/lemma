---
id: "calc1-notes-varberg-calculus-c0366-q12"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 12
question_label: "6.6 Exercise 12"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q12.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$y = \frac{1}{2}(x^2 - 10)$, $y = 0$, and between $x = -2$ and $x = 2$.

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.

## Hint

On $[-2,2]$ the parabola lies below the $x$-axis, so the area integral is negative; the centroid still uses the signed formulas, which give $\bar{y}<0$.

## Solution

Here $f(x) = \frac{1}{2}(x^2 - 10)$ is negative on $[-2,2]$ (it equals $-3$ at $x = \pm 2$ and $-5$ at $x = 0$), so the region lies below the $x$-axis. By symmetry $\bar{x} = 0$. With the signed area
$$A = \int_{-2}^{2}\frac{x^2-10}{2}\,dx = \left[\frac{x^3}{6} - 5x\right]_{-2}^{2} = -\frac{52}{3},$$
we get
$$\frac{1}{2}\int_{-2}^{2}\left(\frac{x^2-10}{2}\right)^2 dx = \frac{1}{8}\int_{-2}^{2}(x^2-10)^2\,dx = \frac{1}{8}\cdot\frac{4592}{15} = \frac{574}{15},$$
so
$$\bar{y} = \frac{574/15}{-52/3} = -\frac{287}{130} \approx -2.208.$$
The centroid is $\boxed{(0, -287/130)}$; it lies inside the region, between $y = -5$ and the chord $y = -3$.
