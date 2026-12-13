---
id: "calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q08"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "other"
assessment_title: "Notes Calculus 1 - Aplikasi Integral"
paper_slug: "calc1-notes-af-kalkulus-1-aplikasi-integral"
question_number: 8
question_label: "Example"
points: null
language: "en"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q08.py"
source_files:
  - "calc_01/refs/af_kalkulus_1_lecture_notes_aplikasi_integral.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The title page prints \"Semester Ganjil 2026/2027\", so academic_year is 2026/2027 and term is Odd."
  - "The statement was read from the embedded textbook screenshot at native resolution."
---

## Problem

Find the volume of the solid formed by rotating about the line $x = -1$ the region bounded by the parabola $y = x^2$ and the lines $y = 0$, $x = 1$.

## Hint

Vertical slices are parallel to the axis $x = -1$, so use cylindrical shells. A slice at $x$ has radius $x + 1$ and height $x^2$.

## Solution

The region lies in $0 \le x \le 1$ under $y = x^2$. A vertical slice at $x$ is a shell of radius

$$r(x) = x - (-1) = x + 1$$

and height $h(x) = x^2$. The volume is

$$V = 2\pi \int_{0}^{1} (x + 1)x^2\,dx = 2\pi \int_{0}^{1} \left(x^3 + x^2\right)\,dx.$$

An antiderivative is

$$2\pi\left[\frac{x^4}{4} + \frac{x^3}{3}\right].$$

At $x = 1$ the bracket equals $\frac{1}{4} + \frac{1}{3} = \frac{7}{12}$, and it is zero at $x = 0$.

$$V = 2\pi \cdot \frac{7}{12} = \boxed{\frac{7\pi}{6}}.$$

As a check with washers in $y$, for $0 \le y \le 1$ the region spans $\sqrt{y} \le x \le 1$, with outer radius $2$ and inner radius $1 + \sqrt{y}$:

$$\pi \int_{0}^{1} \left[4 - \left(1 + \sqrt{y}\right)^2\right]\,dy = \pi \int_{0}^{1} \left(3 - 2\sqrt{y} - y\right)\,dy = \pi\left(3 - \frac{4}{3} - \frac{1}{2}\right) = \frac{7\pi}{6}.$$
