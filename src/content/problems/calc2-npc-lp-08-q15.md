---
id: "calc2-npc-lp-08-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q15.py"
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

$x = \cos(t) + t\sin(t), \qquad y = \sin(t) - t\cos(t), \qquad 0 \le t \le \pi$

## Hint

Differentiate carefully. Most terms cancel and $ds$ becomes simply $t\,dt$.

## Solution

With $x'(t) = t\cos(t)$ and $y'(t) = t\sin(t)$,
$ds = \sqrt{t^{2}\cos^{2}(t) + t^{2}\sin^{2}(t)}\,dt = t\,dt.$

**a. Arc length.**
$L = \int_{0}^{\pi} t\,dt = \frac{\pi^{2}}{2}.$

**b. Area.**
$A = \int y\,dx = \int_{0}^{\pi} \left(\sin(t) - t\cos(t)\right)t\cos(t)\,dt = \int_{0}^{\pi} t\sin t\cos t\,dt - \int_{0}^{\pi} t^{2}\cos^{2}(t)\,dt.$
The first integral is $-\frac{\pi}{4}$, and $\int_{0}^{\pi} t^{2}\cos^{2}(t)\,dt = \frac{1}{2}\int_{0}^{\pi} t^{2}(1 + \cos 2t)\,dt = \frac{\pi^{3}}{6} + \frac{\pi}{4}$. Hence
$A = -\frac{\pi}{4} - \left(\frac{\pi^{3}}{6} + \frac{\pi}{4}\right) = -\frac{\pi^{3}}{6} - \frac{\pi}{2}.$

**c. Surface area.**
$S = 2\pi\int y\,ds = 2\pi\int_{0}^{\pi} \left(\sin(t) - t\cos(t)\right)t\,dt = 2\pi\left(\int_{0}^{\pi} t\sin(t)\,dt - \int_{0}^{\pi} t^{2}\cos(t)\,dt\right) = 2\pi\left(\pi - (-2\pi)\right) = 6\pi^{2}.$
