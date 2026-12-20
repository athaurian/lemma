---
id: "calc2-npc-lp-10-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Tentukan nilai limit berikut (jika ada). Jika limit tersebut tidak ada, buktikan secara matematis dengan menunjukkan setidaknya dua jalur pendekatan yang memberikan nilai limit yang berbeda.

$$\lim_{(x,y)\to(0,0)} (x^2 + y^2)\ln(x^2 + y^2)$$

## Hint

Substitute $u = x^2 + y^2$, so $u \to 0^+$, and use the one-variable limit $\lim_{u\to 0^+} u\ln u = 0$.

## Solution

Let $u = x^2 + y^2$. As $(x,y) \to (0,0)$ we have $u \to 0^+$, so the problem reduces to the one-variable limit $\lim_{u\to 0^+} u\ln u$, which is an indeterminate form $0 \cdot (-\infty)$.

Write it as a quotient and apply L'Hôpital's rule:

$$\lim_{u\to 0^+} u\ln u = \lim_{u\to 0^+} \frac{\ln u}{1/u} \stackrel{\text{L'H}}{=} \lim_{u\to 0^+} \frac{1/u}{-1/u^2} = \lim_{u\to 0^+} (-u) = 0.$$

Therefore

$$\lim_{(x,y)\to(0,0)} (x^2 + y^2)\ln(x^2 + y^2) = \boxed{0}.$$