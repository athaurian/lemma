---
id: "calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q07"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "other"
assessment_title: "Notes Calculus 1 - Aplikasi Integral"
paper_slug: "calc1-notes-af-kalkulus-1-aplikasi-integral"
question_number: 7
question_label: "9-34"
points: null
language: "en"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q07.py"
source_files:
  - "calc_01/refs/af_kalkulus_1_lecture_notes_aplikasi_integral.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The title page prints \"Semester Ganjil 2026/2027\", so academic_year is 2026/2027 and term is Odd."
  - "The slide shows four separate textbook screenshots without letter labels. They are listed in slide layout order, and the solution identifies each by its curves."
  - "The exponent in the second item is -1, confirmed by the graph label y = 1/(1 + x^2) in the same screenshot."
---

## Problem

9-34. Shell method. Let $R$ be the region bounded by the following curves. Use the shell method to find the volume of the solid generated when $R$ is revolved about the indicated axis.

- $y = x - x^2$, $y = 0$, about the $y$-axis
- $y = (1 + x^2)^{-1}$, $y = 0$, $x = 0$, and $x = 2$, about the $y$-axis
- $y = 3x$, $y = 3$, and $x = 0$, about the $y$-axis
- $y = -x^2 + 4x + 2$, $y = x^2 - 6x + 10$, about the $y$-axis

For the third region, use integration and check your answer using the volume formula for a cone.

## Hint

For rotation about the $y$-axis, a vertical slice at $x$ sweeps a cylinder of radius $x$ and height equal to the vertical extent of the region at that $x$. Integrate $2\pi x h(x)$.

## Solution

**$y = x - x^2$, $y = 0$.** The curve meets the axis at $x = 0$ and $x = 1$, and

$$V = 2\pi \int_{0}^{1} x\left(x - x^2\right)\,dx = 2\pi \int_{0}^{1} \left(x^2 - x^3\right)\,dx = 2\pi\left(\frac{1}{3} - \frac{1}{4}\right) = \boxed{\frac{\pi}{6}}.$$

**$y = (1 + x^2)^{-1}$, $y = 0$, $x = 0$, $x = 2$.** Here

$$V = 2\pi \int_{0}^{2} \frac{x}{1 + x^2}\,dx = \pi\left[\ln\left(1 + x^2\right)\right]_{0}^{2} = \boxed{\pi \ln 5}.$$

**$y = 3x$, $y = 3$, $x = 0$.** The region is the triangle with vertices $(0,0)$, $(0,3)$, $(1,3)$. The height at $x$ is $3 - 3x$, so

$$V = 2\pi \int_{0}^{1} x(3 - 3x)\,dx = 6\pi \int_{0}^{1} \left(x - x^2\right)\,dx = 6\pi\left(\frac{1}{2} - \frac{1}{3}\right) = \boxed{\pi}.$$

The cone check: rotating the triangle produces a cone of radius $1$ and height $3$, with volume $\frac{1}{3}\pi \cdot 1^2 \cdot 3 = \pi$.

**$y = -x^2 + 4x + 2$, $y = x^2 - 6x + 10$.** The curves meet when

$$-x^2 + 4x + 2 = x^2 - 6x + 10 \iff 2x^2 - 10x + 8 = 0 \iff x^2 - 5x + 4 = 0,$$

so $x = 1$ or $x = 4$. On $[1, 4]$ the first curve is the upper one. Then

$$V = 2\pi \int_{1}^{4} x\left[\left(-x^2 + 4x + 2\right) - \left(x^2 - 6x + 10\right)\right]\,dx = 2\pi \int_{1}^{4} \left(-2x^3 + 10x^2 - 8x\right)\,dx.$$

An antiderivative is

$$2\pi\left[-\frac{x^4}{2} + \frac{10x^3}{3} - 4x^2\right].$$

At $x = 4$ the bracket equals $-128 + \frac{640}{3} - 64 = \frac{64}{3}$, and at $x = 1$ it equals $-\frac{1}{2} + \frac{10}{3} - 4 = -\frac{7}{6}$. The difference is $\frac{64}{3} + \frac{7}{6} = \frac{45}{2}$, so

$$V = 2\pi \cdot \frac{45}{2} = \boxed{45\pi}.$$
