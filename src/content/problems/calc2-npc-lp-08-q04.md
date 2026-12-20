---
id: "calc2-npc-lp-08-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Dapatkan persamaan kartesian, identifikasi jenis kurva yang terbentuk dan sketsakan

$x = 2(t - \sin(t)), \qquad y = 2(1 - \cos(t))$

## Hint

Solve the $y$ equation for $\cos(t)$, then eliminate $t$ from the $x$ equation one arch at a time.

## Solution

From $y = 2(1 - \cos(t))$ we get
$\cos(t) = 1 - \frac{y}{2}, \qquad 0 \le y \le 4.$
On the first arch $0 \le t \le \pi$, $\sin(t) = \frac{\sqrt{y(4-y)}}{2}$, hence
$x = 2\arccos\left(1 - \frac{y}{2}\right) - \sqrt{y(4-y)}.$
The second arch $t \in [\pi, 2\pi]$ mirrors it: $x = 2\left(2\pi - \arccos\left(1 - \frac{y}{2}\right)\right) + \sqrt{y(4-y)}$.

The curve is a cycloid, the path of a point on a circle of radius 2 rolling along the $x$-axis. Sketch repeated arches of width $4\pi$ and height 4, with cusps on the $x$-axis at $x = 4k\pi$, each arch peaking at $\left(2\pi + 4k\pi, 4\right)$.
