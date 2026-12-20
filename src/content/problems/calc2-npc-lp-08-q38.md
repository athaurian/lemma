---
id: "calc2-npc-lp-08-q38"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 38
question_label: "B18"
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

$r = 2 + 4\cos(\theta)$

## Hint

Find where $r = 0$ first. The range of $r$ fixes which kind of limaçon this is.

## Solution

**Symmetry tests.**

1. Polar axis ($\theta \to -\theta$): $2 + 4\cos(-\theta) = 2 + 4\cos\theta$, so the curve is symmetric about the polar axis.
2. Line $\theta = \frac{\pi}{2}$ ($\theta \to \pi - \theta$): $2 - 4\cos\theta \neq 2 + 4\cos\theta$. The test fails.
3. Pole ($\theta \to \theta + \pi$): $2 - 4\cos\theta \neq 2 + 4\cos\theta$. The test fails.

**Type and sketch.** Since $4 > 2$, this is a limaçon with an inner loop. The radius is zero when $\cos\theta = -\frac{1}{2}$, at $\theta = \frac{2\pi}{3}$ and $\theta = \frac{4\pi}{3}$. The outer loop is traced where $r > 0$, with maximum $r = 6$ at $\theta = 0$ reaching $(6,0)$. For $\theta \in \left(\frac{2\pi}{3}, \frac{4\pi}{3}\right)$ the radius is negative, which traces the inner loop, passing through $(2,0)$ at $\theta = \pi$. Sketch: a large oval on the right with a small loop nested inside it, both meeting at the pole, symmetric about the polar axis.
