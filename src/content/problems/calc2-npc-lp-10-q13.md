---
id: "calc2-npc-lp-10-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Tentukan nilai limit berikut (jika ada). Jika limit tersebut tidak ada, buktikan secara matematis dengan menunjukkan setidaknya dua jalur pendekatan yang memberikan nilai limit yang berbeda.

$$\lim_{(x,y)\to(0,0)} \frac{x^{7/3}\,y}{x^2 + 2}$$

## Hint

The denominator stays away from zero near the origin, so bound the numerator and squeeze.

## Solution

For all $(x,y)$, $x^2 + 2 \ge 2$, so

$$0 \le \left|\frac{x^{7/3}\,y}{x^2+2}\right| \le \frac{|x|^{7/3}\,|y|}{2}.$$

As $(x,y) \to (0,0)$ we have $|x|^{7/3} \to 0$ and $|y| \to 0$, hence the bound tends to $0$. By the squeeze theorem,

$$\lim_{(x,y)\to(0,0)} \frac{x^{7/3}\,y}{x^2 + 2} = \boxed{0}.$$