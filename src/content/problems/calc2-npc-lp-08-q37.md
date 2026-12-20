---
id: "calc2-npc-lp-08-q37"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 37
question_label: "B17"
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

$r = 1 + \cos(\theta)$

## Hint

The cosine is even, so start with the polar-axis test, then try $\theta \to \pi - \theta$ and $\theta \to \theta + \pi$.

## Solution

**Symmetry tests.**

1. Polar axis ($\theta \to -\theta$): $1 + \cos(-\theta) = 1 + \cos\theta$, so the curve is symmetric about the polar axis.
2. Line $\theta = \frac{\pi}{2}$ ($\theta \to \pi - \theta$): $1 + \cos(\pi - \theta) = 1 - \cos\theta \neq 1 + \cos\theta$. The test fails.
3. Pole ($\theta \to \theta + \pi$): $1 + \cos(\theta + \pi) = 1 - \cos\theta \neq 1 + \cos\theta$. The test fails.

**Type and sketch.** The curve is a cardioid. Key values: $r = 2$ at $\theta = 0$, $r = 1$ at $\theta = \pm\frac{\pi}{2}$, and $r = 0$ at $\theta = \pi$. Sketch: a heart-shaped curve with its cusp at the pole pointing left, rounded on the right, reaching $(2,0)$ on the polar axis and $(0, \pm 1)$ on the vertical. Draw only the upper half, then reflect it across the polar axis.
