---
id: "calc2-npc-lp-10-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 16
question_label: "A16"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Tentukan nilai limit berikut (jika ada). Jika limit tersebut tidak ada, buktikan secara matematis dengan menunjukkan setidaknya dua jalur pendekatan yang memberikan nilai limit yang berbeda.

$$\lim_{(x,y)\to(0,0)} \frac{x^2y^2}{x^4 + 3y^4}$$

## Hint

Approach the origin along straight lines $y = kx$ and see how the value depends on $k$.

## Solution

Along the line $y = kx$ with $x \neq 0$:

$$\frac{x^2(kx)^2}{x^4 + 3(kx)^4} = \frac{k^2 x^4}{x^4(1 + 3k^4)} = \frac{k^2}{1 + 3k^4}.$$

This value depends on $k$:

- $k = 0$ (the $x$-axis): limit $0$.
- $k = 1$ (the line $y = x$): limit $\dfrac{1}{4}$.

Two paths give different limits, so the limit does not exist.