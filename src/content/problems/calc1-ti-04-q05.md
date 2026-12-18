---
id: "calc1-ti-04-q05"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 4 Kalkulus 1"
paper_slug: "calc1-ti-04"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-ti-04-q05.py"
source_files:
  - "calc_01/assignments/ti_04.pdf (p. 3)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
  - "The source figure is a shaded 3D illustration of the bead. It is kept as a grayscale raster fallback, since a redrawn vector figure cannot be visually verified by this subagent."
---

## Problem

Sebuah manik-manik kalung dibuat dari bola kayu pejal berjari-jari $R = 5$ cm. Bola tersebut dilubangi dengan bor berbentuk tabung berjari-jari $a = 3$ cm, tepat melalui pusat bola, sehingga terbentuk lubang tembus untuk tali. Dengan menggunakan konsep integral, tentukan volume kayu yang tersisa pada manik-manik tersebut.

![Bead made from a solid wooden sphere of radius R = 5 cm drilled through its center with a cylindrical hole of radius a = 3 cm](/diagrams/calc1-ti-04-q05-fig1-fallback.png)

## Hint

Slice the bead perpendicular to the axis of the hole. Each slice is a washer whose outer radius is the cross-section radius of the sphere and whose inner radius is the drill radius, and the slices exist only where the sphere is wider than the hole.

## Solution

Place the centre of the sphere at the origin and let the axis of the cylindrical hole be the $x$-axis. A plane perpendicular to the $x$-axis at position $x$ cuts the sphere in a circle of radius

$$r_{\text{outer}}(x) = \sqrt{R^2 - x^2} = \sqrt{25-x^2},$$

and it cuts the drill in a circle of radius $r_{\text{inner}} = a = 3$. The slice is a washer only where $25-x^2 \ge 9$, that is, for $-4 \le x \le 4$.

The volume is

$$V = \int_{-4}^{4} \pi\left[(25-x^2) - 9\right]dx = \pi\int_{-4}^{4}(16-x^2)\,dx.$$

By symmetry,

$$V = 2\pi\left[16x - \frac{x^3}{3}\right]_0^4 = 2\pi\left(64 - \frac{64}{3}\right) = 2\pi\cdot\frac{128}{3} = \boxed{\frac{256\pi}{3}}.$$

So the remaining wood has volume

$$V = \frac{256\pi}{3}\ \text{cm}^3 \approx 268.08\ \text{cm}^3.$$

As a check, the removed part consists of a cylinder of radius $3$ and length $8$ plus two spherical caps of height $5-4 = 1$. The removed volume is

$$72\pi + 2\cdot\frac{\pi(1)^2(3\cdot 5 - 1)}{3} = 72\pi + \frac{28\pi}{3} = \frac{244\pi}{3},$$

and the sphere has volume $\dfrac{4\pi\cdot 125}{3} = \dfrac{500\pi}{3}$, leaving $\dfrac{500\pi - 244\pi}{3} = \dfrac{256\pi}{3}$.
