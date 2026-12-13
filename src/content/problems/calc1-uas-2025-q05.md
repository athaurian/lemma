---
id: "calc1-uas-2025-q05"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2025/2026)"
paper_slug: "calc1-uas-2025"
question_number: 5
question_label: "5"
points: 15
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2025-q05.py"
source_files:
  - "calc_01/exams/uas-2025/uas_2025_official.pdf (p. 9)"
  - "calc_01/exams/uas-2025/uas_2025_soal.pdf (p. 9)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure shows R as the single hump on 0 <= x <= pi/4, starting at the y-axis, and the solution uses that interval."
---

## Problem

Diketahui $R$ adalah daerah yang diapit oleh sumbu-$x$ dan kurva fungsi $y = \sin^2(2x)\cos^{3/2}(2x)$ seperti yang diperlihatkan pada gambar di bawah ini.

![Graph of y = sin^2(2x) cos^(3/2)(2x) with the region R between the curve and the x-axis](/diagrams/calc1-uas-2025-q05-fig1-fallback.png)

a. Bila $R$ diputar mengelilingi sumbu-$x$, berapa volume dari benda solid tersebut?

b. Tentukan rumus integral volume benda solid yang dihasilkan ketika $R$ diputar mengelilingi sumbu-$y$. Rumus integral cukup ditulis, tidak untuk dievaluasi.

## Hint

For (a), disks of radius $y$ give $V = \pi\int y^2\,dx$, and a $u = 2x$ substitution reduces the trigonometric integral to a polynomial in $\sin u$. For (b), cylindrical shells of radius $x$ and height $y$ give $V = 2\pi\int xy\,dx$.

## Solution

From the figure, $R$ is the hump between the $x$-axis and the curve for $0 \le x \le \frac{\pi}{4}$, the interval where $\cos(2x) \ge 0$.

a. Disks perpendicular to the $x$-axis have radius $y$, so

$$V_x = \pi\int_0^{\pi/4}\left[\sin^2(2x)\cos^{3/2}(2x)\right]^2dx = \pi\int_0^{\pi/4}\sin^4(2x)\cos^3(2x)\,dx.$$

With $u = 2x$, $du = 2\,dx$,

$$V_x = \frac{\pi}{2}\int_0^{\pi/2}\sin^4 u\cos^3 u\,du = \frac{\pi}{2}\int_0^{\pi/2}\sin^4 u\,(1-\sin^2 u)\cos u\,du.$$

Substituting $w = \sin u$,

$$\int_0^{\pi/2}\sin^4 u\cos^3 u\,du = \int_0^1 w^4(1-w^2)\,dw = \frac{1}{5} - \frac{1}{7} = \frac{2}{35}.$$

Hence

$$V_x = \frac{\pi}{2}\cdot\frac{2}{35} = \boxed{\frac{\pi}{35}}.$$

b. Cylindrical shells around the $y$-axis have radius $x$ and height $y$, so the volume is

$$V_y = \boxed{2\pi\int_0^{\pi/4} x\,\sin^2(2x)\cos^{3/2}(2x)\,dx}.$$

The integral is left unevaluated as requested.
