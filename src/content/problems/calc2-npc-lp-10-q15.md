---
id: "calc2-npc-lp-10-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Tentukan nilai limit berikut (jika ada). Jika limit tersebut tidak ada, buktikan secara matematis dengan menunjukkan setidaknya dua jalur pendekatan yang memberikan nilai limit yang berbeda.

$$\lim_{(x,y)\to(0,0)} \frac{x^{3/2}\,y}{x^2 + y^4}$$

## Hint

The power $x^{3/2}$ requires $x \ge 0$. Try the path $x = y^2$ and compare it with a coordinate axis.

## Solution

The expression is defined for $x \ge 0$ (with $x^{3/2} = (\sqrt{x})^3$), and the denominator is positive off the origin.

Path 1, $y = 0$:

$$\frac{x^{3/2}\cdot 0}{x^2} = 0 \quad\Longrightarrow\quad \lim_{x\to 0^+} 0 = 0.$$

Path 2, $x = y^2$ with $y > 0$:

$$\frac{(y^2)^{3/2}\,y}{y^4 + y^4} = \frac{y^3 \cdot y}{2y^4} = \frac{1}{2} \quad\Longrightarrow\quad \lim_{y\to 0^+} \frac{1}{2} = \frac{1}{2}.$$

The two paths give different limits ($0$ and $1/2$), so the limit does not exist.