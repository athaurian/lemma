---
id: "calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q10"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - Aplikasi Integral"
paper_slug: "calc1-notes-af-kalkulus-1-aplikasi-integral"
question_number: 10
question_label: "Exercise"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q10.py"
source_files:
  - "calc_01/refs/af_kalkulus_1_lecture_notes_aplikasi_integral.pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The title page prints \"Semester Ganjil 2026/2027\", so academic_year is 2026/2027 and term is Odd."
  - "The slide does not shade the region in its figure. The region between the curve and the x-axis on [-1, 3] is the only closed region determined by the curve alone, and it is used for all four rotations."
  - "The y-axis and x = 4 results were cross-checked with washer integrals in the verification script."
---

## Problem

Carilah volume benda yang dihasilkan apabila kurva $y = 3 + 2x - x^2$ diputar mengelilingi

- Sumbu-$x$
- Sumbu-$y$
- Garis $y = -1$
- Garis $x = 4$

## Hint

The curve meets the $x$-axis at $x = -1$ and $x = 3$ and opens downward. Use disks or washers for rotation about horizontal lines and shells for rotation about the $y$-axis and about $x = 4$.

## Solution

The curve is

$$f(x) = 3 + 2x - x^2 = 4 - (x - 1)^2,$$

so it meets the $x$-axis at $x = -1$ and $x = 3$, with maximum $4$ at $x = 1$. Take the region between the curve and the $x$-axis on $[-1, 3]$.

**Sumbu-$x$ (the $x$-axis).** Disks of radius $f(x)$:

$$V = \pi \int_{-1}^{3} f(x)^2\,dx = \pi \int_{-1}^{3} \left(x^4 - 4x^3 - 2x^2 + 12x + 9\right)\,dx.$$

An antiderivative is

$$\frac{x^5}{5} - x^4 - \frac{2x^3}{3} + 6x^2 + 9x.$$

At $x = 3$ it equals $\frac{153}{5}$, and at $x = -1$ it equals $-\frac{53}{15}$. The difference is $\frac{512}{15}$, so

$$V = \boxed{\frac{512\pi}{15}}.$$

**Sumbu-$y$ (the $y$-axis).** Write $x = 1 \pm \sqrt{4 - y}$ for $0 \le y \le 4$. For $0 \le y \le 3$ the left branch is negative, so the inner radius is $\sqrt{4 - y} - 1$. For $3 \le y \le 4$ the inner radius is $1 - \sqrt{4 - y}$. In both cases the difference of squares of the radii is

$$\left(1 + \sqrt{4 - y}\right)^2 - \left(\left|1 - \sqrt{4 - y}\right|\right)^2 = 4\sqrt{4 - y}.$$

The volume is

$$V = \pi \int_{0}^{4} 4\sqrt{4 - y}\,dy = 4\pi \cdot \frac{16}{3} = \boxed{\frac{64\pi}{3}}.$$

**Garis $y = -1$.** Washers with outer radius $f(x) + 1$ and inner radius $1$:

$$V = \pi \int_{-1}^{3} \left[\left(f(x) + 1\right)^2 - 1\right]\,dx = \pi \int_{-1}^{3} \left(f(x)^2 + 2f(x)\right)\,dx.$$

The area under the curve is

$$\int_{-1}^{3} f(x)\,dx = \left[3x + x^2 - \frac{x^3}{3}\right]_{-1}^{3} = 9 - \left(-\frac{5}{3}\right) = \frac{32}{3}.$$

Combining the two integrals,

$$V = \pi\left(\frac{512}{15} + \frac{64}{3}\right) = \pi\left(\frac{512}{15} + \frac{320}{15}\right) = \boxed{\frac{832\pi}{15}}.$$

**Garis $x = 4$.** Shells with radius $4 - x$ and height $f(x)$:

$$V = 2\pi \int_{-1}^{3} (4 - x)f(x)\,dx = 2\pi \int_{-1}^{3} \left(x^3 - 6x^2 + 5x + 12\right)\,dx.$$

An antiderivative is

$$\frac{x^4}{4} - 2x^3 + \frac{5x^2}{2} + 12x.$$

At $x = 3$ it equals $\frac{99}{4}$, and at $x = -1$ it equals $-\frac{29}{4}$. The difference is $32$, so

$$V = 2\pi \cdot 32 = \boxed{64\pi}.$$
