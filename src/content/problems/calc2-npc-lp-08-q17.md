---
id: "calc2-npc-lp-08-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q17.py"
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

$x = e^{t}\cos(t), \qquad y = e^{t}\sin(t), \qquad 0 \le t \le \pi$

## Hint

Expand $x'(t)^{2} + y'(t)^{2}$ and factor $e^{2t}$. It reduces to $2e^{2t}$.

## Solution

With $x'(t) = e^{t}(\cos t - \sin t)$ and $y'(t) = e^{t}(\sin t + \cos t)$,
$ds = e^{t}\sqrt{(\cos t - \sin t)^{2} + (\sin t + \cos t)^{2}}\,dt = \sqrt{2}e^{t}\,dt.$

**a. Arc length.**
$L = \int_{0}^{\pi} \sqrt{2}e^{t}\,dt = \sqrt{2}\left(e^{\pi} - 1\right).$

**b. Area.**
$A = \int y\,dx = \int_{0}^{\pi} e^{t}\sin(t) \cdot e^{t}(\cos t - \sin t)\,dt = \int_{0}^{\pi} e^{2t}\left(\sin t\cos t - \sin^{2}t\right)dt.$
Since $\sin t\cos t - \sin^{2}t = \frac{1}{2}\left(\sin 2t + \cos 2t - 1\right)$ and $\int e^{2t}\left(\sin 2t + \cos 2t\right)dt = e^{2t}\sin 2t$,
$A = \left[\frac{e^{2t}\sin 2t}{4} - \frac{e^{2t}}{4}\right]_{0}^{\pi} = \frac{1 - e^{2\pi}}{4}.$

**c. Surface area.**
$S = 2\pi\int y\,ds = 2\pi\int_{0}^{\pi} e^{t}\sin(t)\cdot\sqrt{2}e^{t}\,dt = 2\sqrt{2}\pi\int_{0}^{\pi} e^{2t}\sin(t)\,dt = 2\sqrt{2}\pi\left[\frac{e^{2t}(2\sin t - \cos t)}{5}\right]_{0}^{\pi} = \frac{2\sqrt{2}\pi}{5}\left(e^{2\pi} + 1\right).$
