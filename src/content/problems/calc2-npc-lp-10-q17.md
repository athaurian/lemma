---
id: "calc2-npc-lp-10-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Tentukan nilai limit berikut (jika ada). Jika limit tersebut tidak ada, buktikan secara matematis dengan menunjukkan setidaknya dua jalur pendekatan yang memberikan nilai limit yang berbeda.

$$\lim_{(x,y)\to(0,0)} \frac{x^2 - y^6}{xy^3}$$

## Hint

The combination $y^6 = (y^3)^2$ suggests the paths $x = y^3$ and $x = 2y^3$.

## Solution

The expression is defined for $x \neq 0$ and $y \neq 0$.

Path 1, $x = y^3$:

$$\frac{(y^3)^2 - y^6}{y^3 \cdot y^3} = \frac{y^6 - y^6}{y^6} = 0 \quad\Longrightarrow\quad \lim_{y\to 0} 0 = 0.$$

Path 2, $x = 2y^3$:

$$\frac{4y^6 - y^6}{2y^3 \cdot y^3} = \frac{3y^6}{2y^6} = \frac{3}{2} \quad\Longrightarrow\quad \lim_{y\to 0} \frac{3}{2} = \frac{3}{2}.$$

The two paths give different limits ($0$ and $3/2$), so the limit does not exist.