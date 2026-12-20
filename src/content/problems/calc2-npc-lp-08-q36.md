---
id: "calc2-npc-lp-08-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 36
question_label: "B16"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Jelaskan jawaban anda pada soal di bawah ini terkait jenis kurva polar. Anda wajib menguji simetrisitas sebelum menggambar grafiknya

$r = 4\cos(\theta)$

## Hint

Run the three standard tests: replace $\theta$ by $-\theta$, by $\pi - \theta$, and replace $r$ by $-r$ (or $\theta$ by $\theta + \pi$).

## Solution

**Symmetry tests.**

1. Polar axis ($\theta \to -\theta$): $4\cos(-\theta) = 4\cos\theta$, so the equation is unchanged. The curve is symmetric about the polar axis.
2. Line $\theta = \frac{\pi}{2}$ ($\theta \to \pi - \theta$): $4\cos(\pi - \theta) = -4\cos\theta \neq 4\cos\theta$. The test fails.
3. Pole ($r \to -r$ or $\theta \to \theta + \pi$): $-r = 4\cos\theta$ is not equivalent to $r = 4\cos\theta$, and $4\cos(\theta + \pi) = -4\cos\theta$. The test fails.

**Type and sketch.** Multiply by $r$:
$r^{2} = 4r\cos\theta \implies x^{2} + y^{2} = 4x \implies (x - 2)^{2} + y^{2} = 4.$
The curve is a circle of radius 2 centered at $(2,0)$. Even though the pole test fails, the circle passes through the pole at $\theta = \pm\frac{\pi}{2}$, where $r = 0$. Sketch: the circle through the origin with diameter from $(0,0)$ to $(4,0)$ on the polar axis, reaching $r = 4$ at $\theta = 0$ and $r = 2$ at $\theta = \pm\frac{\pi}{3}$.
