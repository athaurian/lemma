---
id: "calc2-npc-lp-06-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 29
question_label: "B9"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat berikut. Sketsakan grafiknya beserta unsur-unsur pentingnya.

Elips, pusat $O(0, 0)$, salah satu fokus di $F(-4, 0)$, eksentrisitas $e = \frac{4}{5}$.

## Hint

The focus lies on the $x$-axis, so the major axis is horizontal. Use $e = \frac{c}{a}$ with $c = 4$, then $b^{2} = a^{2} - c^{2}$.

## Solution

The focus $F(-4, 0)$ lies on the $x$-axis, so the major axis is horizontal and $c = 4$. The eccentricity is

$$e = \frac{c}{a} = \frac{4}{5} \quad\Longrightarrow\quad a = 5.$$

Then

$$b^{2} = a^{2} - c^{2} = 25 - 16 = 9.$$

Therefore the ellipse is

$$\frac{x^{2}}{25} + \frac{y^{2}}{9} = 1.$$
