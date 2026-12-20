---
id: "calc2-npc-lp-08-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Untuk setiap kurva parametrik berikut, tentukan:

a. Panjang busur pada interval yang diberikan
b. Luas daerah di bawah kurva (antara kurva dan sumbu-x)
c. Luas permukaan yang terbentuk jika kurva diputar mengelilingi sumbu-x

$x = t\cos(t), \qquad y = t\sin(t), \qquad 0 \le t \le \pi$

## Hint

Expand $x'(t)^{2} + y'(t)^{2}$. The cross terms cancel and leave $1 + t^{2}$.

## Solution

With $x'(t) = \cos(t) - t\sin(t)$ and $y'(t) = \sin(t) + t\cos(t)$,
$ds = \sqrt{(\cos t - t\sin t)^{2} + (\sin t + t\cos t)^{2}}\,dt = \sqrt{1 + t^{2}}\,dt.$

**a. Arc length.**
$L = \int_{0}^{\pi} \sqrt{1 + t^{2}}\,dt = \left[\frac{t}{2}\sqrt{1 + t^{2}} + \frac{1}{2}\ln\left(t + \sqrt{1 + t^{2}}\right)\right]_{0}^{\pi} = \frac{\pi}{2}\sqrt{1 + \pi^{2}} + \frac{1}{2}\ln\left(\pi + \sqrt{1 + \pi^{2}}\right).$

**b. Area.**
$A = \int y\,dx = \int_{0}^{\pi} t\sin(t)\left(\cos(t) - t\sin(t)\right)dt = \int_{0}^{\pi} t\sin t\cos t\,dt - \int_{0}^{\pi} t^{2}\sin^{2}(t)\,dt.$
The first integral is $\frac{1}{2}\int t\sin(2t)\,dt = -\frac{\pi}{4}$, and $\int t^{2}\sin^{2}(t)\,dt = \frac{1}{2}\int t^{2}(1 - \cos 2t)\,dt = \frac{\pi^{3}}{6} - \frac{\pi}{4}$. Hence
$A = -\frac{\pi}{4} - \left(\frac{\pi^{3}}{6} - \frac{\pi}{4}\right) = -\frac{\pi^{3}}{6}.$
The signed area is negative because the spiral turns below the $x$-axis over most of this interval.

**c. Surface area.**
$S = 2\pi\int y\,ds = 2\pi\int_{0}^{\pi} t\sin(t)\sqrt{1 + t^{2}}\,dt \approx 42.3225.$
The integrand has no elementary antiderivative, so the exact surface area stays in integral form and the value is the numerical approximation.
