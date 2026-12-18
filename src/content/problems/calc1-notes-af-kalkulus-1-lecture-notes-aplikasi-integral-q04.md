---
id: "calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q04"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - Aplikasi Integral"
paper_slug: "calc1-notes-af-kalkulus-1-aplikasi-integral"
question_number: 4
question_label: "7a"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q04.py"
source_files:
  - "calc_01/refs/af_kalkulus_1_lecture_notes_aplikasi_integral.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The title page prints \"Semester Ganjil 2026/2027\", so academic_year is 2026/2027 and term is Odd."
  - "The follow-up question is printed on the same slide and is treated as part b of the same problem."
---

## Problem

7. Find the volume of the solid obtained by rotating the region bounded by the following curves and rotated about the $x$-axis.

a. $y = 2x^2$ and $y = x^3$

What if it is revolved about the $y$-axis?

## Hint

The curves meet at $x = 0$ and $x = 2$. For the $x$-axis use washers, and for the $y$-axis use cylindrical shells.

## Solution

The curves intersect when

$$2x^2 = x^3 \iff x^2(2 - x) = 0 \iff x = 0 \text{ or } x = 2.$$

On $(0, 2)$ the parabola $2x^2$ lies above $x^3$.

**About the $x$-axis.** Washers with outer radius $2x^2$ and inner radius $x^3$:

$$V_x = \pi \int_{0}^{2} \left[\left(2x^2\right)^2 - \left(x^3\right)^2\right]\,dx = \pi \int_{0}^{2} \left(4x^4 - x^6\right)\,dx.$$

$$V_x = \pi \left[\frac{4x^5}{5} - \frac{x^7}{7}\right]_{0}^{2} = \pi \left(\frac{128}{5} - \frac{128}{7}\right) = 128\pi \cdot \frac{2}{35} = \boxed{\frac{256\pi}{35}}.$$

**About the $y$-axis.** Shells with radius $x$ and height $2x^2 - x^3$:

$$V_y = 2\pi \int_{0}^{2} x\left(2x^2 - x^3\right)\,dx = 2\pi \int_{0}^{2} \left(2x^3 - x^4\right)\,dx.$$

$$V_y = 2\pi \left[\frac{x^4}{2} - \frac{x^5}{5}\right]_{0}^{2} = 2\pi \left(8 - \frac{32}{5}\right) = 2\pi \cdot \frac{8}{5} = \boxed{\frac{16\pi}{5}}.$$
