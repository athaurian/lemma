---
id: "calc2-npc-lp-06-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 28
question_label: "B8"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat berikut. Sketsakan grafiknya beserta unsur-unsur pentingnya.

Hiperbola, pusat $O(0, 0)$, asimtot $3x - 4y = 0$, dan $3x + 4y = 0$, salah satu fokus di $F(10, 0)$.

## Hint

The asymptotes are $y = \pm\frac{3}{4}x$, so $\frac{b}{a} = \frac{3}{4}$ for a horizontal transverse axis. Use $c^{2} = a^{2} + b^{2}$ with $c = 10$.

## Solution

The focus $F(10, 0)$ lies on the $x$-axis, so the transverse axis is horizontal and

$$\frac{x^{2}}{a^{2}} - \frac{y^{2}}{b^{2}} = 1.$$

The asymptotes $3x \mp 4y = 0$ are $y = \pm\frac{3}{4}x$, hence

$$\frac{b}{a} = \frac{3}{4} \quad\Longrightarrow\quad b = \frac{3}{4}a.$$

The focus gives $c = 10$, so

$$a^{2} + b^{2} = c^{2} = 100 \quad\Longrightarrow\quad a^{2} + \frac{9}{16}a^{2} = 100 \quad\Longrightarrow\quad \frac{25}{16}a^{2} = 100,$$

hence $a^{2} = 64$ and $b^{2} = \frac{9}{16}\cdot 64 = 36$. Therefore

$$\frac{x^{2}}{64} - \frac{y^{2}}{36} = 1.$$
