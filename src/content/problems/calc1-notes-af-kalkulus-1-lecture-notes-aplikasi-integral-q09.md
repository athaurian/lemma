---
id: "calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q09"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - Aplikasi Integral"
paper_slug: "calc1-notes-af-kalkulus-1-aplikasi-integral"
question_number: 9
question_label: "Example 2"
points: null
language: "en"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q09.py"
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

EXAMPLE 2 Shells about the x-axis. Let $R$ be the region in the first quadrant bounded by the graph of $y = \sqrt{x - 2}$ and the line $y = 2$. Find the volume of the solid generated when $R$ is revolved about the $x$-axis.

## Hint

The curve meets $y = 2$ at $x = 6$. Since the axis of rotation is horizontal and the region lies above it, washers with outer radius $2$ and inner radius $\sqrt{x - 2}$ work directly.

## Solution

The curve $y = \sqrt{x - 2}$ starts at $(2, 0)$ and meets the line $y = 2$ when

$$\sqrt{x - 2} = 2 \iff x - 2 = 4 \iff x = 6.$$

For $2 \le x \le 6$ the region lies between the curve and the line. A vertical slice perpendicular to the $x$-axis is a washer with outer radius $2$ and inner radius $\sqrt{x - 2}$:

$$A(x) = \pi\left[2^2 - \left(\sqrt{x - 2}\right)^2\right] = \pi\left(4 - (x - 2)\right) = \pi(6 - x).$$

The volume is

$$V = \pi \int_{2}^{6} (6 - x)\,dx = \pi\left[6x - \frac{x^2}{2}\right]_{2}^{6}.$$

At $x = 6$ the bracket equals $36 - 18 = 18$, and at $x = 2$ it equals $12 - 2 = 10$.

$$V = \pi(18 - 10) = \boxed{8\pi}.$$

As a shell-method check, a horizontal slice at height $y$ has radius $y$ and length $6 - (y^2 + 2) = 4 - y^2$:

$$2\pi \int_{0}^{2} y\left(4 - y^2\right)\,dy = 2\pi\left[2y^2 - \frac{y^4}{4}\right]_{0}^{2} = 2\pi(8 - 4) = 8\pi.$$
