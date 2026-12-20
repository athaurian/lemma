---
id: "calc2-npc-lp-10-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Tentukan nilai limit berikut (jika ada). Jika limit tersebut tidak ada, buktikan secara matematis dengan menunjukkan setidaknya dua jalur pendekatan yang memberikan nilai limit yang berbeda.

$$\lim_{(x,y)\to(0,0)} \frac{y^2\sin^2 x}{x^4 + y^4}$$

## Hint

Try the coordinate axes first, then a diagonal line such as $y = x$.

## Solution

Since $y^2\sin^2 x \ge 0$ and $x^4 + y^4 > 0$ off the origin, consider two paths.

Path 1, $y = 0$ (the $x$-axis):

$$\frac{0 \cdot \sin^2 x}{x^4} = 0 \quad\Longrightarrow\quad \lim_{x\to 0} 0 = 0.$$

Path 2, $y = x$:

$$\frac{x^2\sin^2 x}{2x^4} = \frac{1}{2}\left(\frac{\sin x}{x}\right)^2 \xrightarrow[x\to 0]{} \frac{1}{2},$$

using $\lim_{x\to 0}\dfrac{\sin x}{x} = 1$.

The two paths give different limits ($0$ and $1/2$), so the limit does not exist.