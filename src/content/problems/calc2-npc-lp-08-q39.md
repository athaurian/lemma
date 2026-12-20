---
id: "calc2-npc-lp-08-q39"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 39
question_label: "B19"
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

$r = 2\sin(3\theta)$

## Hint

For the $\theta \to \pi - \theta$ test use $\sin(3\pi - 3\theta) = \sin(3\theta)$. Count the petals from the zeros of $r$.

## Solution

**Symmetry tests.**

1. Polar axis ($\theta \to -\theta$): $2\sin(-3\theta) = -2\sin(3\theta) \neq 2\sin(3\theta)$. The test fails.
2. Line $\theta = \frac{\pi}{2}$ ($\theta \to \pi - \theta$): $2\sin(3\pi - 3\theta) = 2\sin(3\theta)$ since $\sin(3\pi - \alpha) = \sin\alpha$. The curve is symmetric about the line $\theta = \frac{\pi}{2}$.
3. Pole ($\theta \to \theta + \pi$): $2\sin(3\theta + 3\pi) = -2\sin(3\theta) \neq 2\sin(3\theta)$. The test fails.

**Type and sketch.** This is a three-petaled rose. The radius vanishes at $3\theta = k\pi$, that is $\theta = \frac{k\pi}{3}$, and $|r| = 2$ between consecutive zeros. For $r > 0$ the petals point along $\theta = \frac{\pi}{6}$, $\theta = \frac{5\pi}{6}$, and $\theta = \frac{3\pi}{2}$. Sketch: three equal petals of length 2, one pointing up-left, one up-right, one straight down, symmetric about the vertical axis.
