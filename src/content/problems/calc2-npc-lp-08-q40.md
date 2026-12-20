---
id: "calc2-npc-lp-08-q40"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 40
question_label: "B20"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Jelaskan jawaban anda pada soal di bawah ini terkait jenis kurva polar. Anda wajib menguji simetrisitas sebelum menggambar grafiknya

$r = 9\cos(2\theta)$

## Hint

Use $\cos(-2\theta) = \cos(2\theta)$, $\cos(2\pi - 2\theta) = \cos(2\theta)$, and $\cos(2\theta + 2\pi) = \cos(2\theta)$.

## Solution

**Symmetry tests.**

1. Polar axis ($\theta \to -\theta$): $9\cos(-2\theta) = 9\cos(2\theta)$, so the curve is symmetric about the polar axis.
2. Line $\theta = \frac{\pi}{2}$ ($\theta \to \pi - \theta$): $9\cos(2\pi - 2\theta) = 9\cos(2\theta)$, so the curve is symmetric about the line $\theta = \frac{\pi}{2}$.
3. Pole ($\theta \to \theta + \pi$): $9\cos(2\theta + 2\pi) = 9\cos(2\theta)$, so the curve is symmetric about the pole.

**Type and sketch.** This is a four-petaled rose. The radius vanishes at $2\theta = \frac{\pi}{2} + k\pi$, that is $\theta = \frac{\pi}{4} + \frac{k\pi}{2}$, and reaches $|r| = 9$ at $\theta = 0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}$. Sketch: four petals of length 9 lying along the coordinate axes, one in each quadrant direction, drawn after the symmetry checks because all three tests pass.
