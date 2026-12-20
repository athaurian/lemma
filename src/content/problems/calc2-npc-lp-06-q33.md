---
id: "calc2-npc-lp-06-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 33
question_label: "B13"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat berikut. Sketsakan grafiknya beserta unsur-unsur pentingnya.

Hiperbola, pusat $O(0, 0)$, eksentrisitas $e = \frac{5}{3}$ transverse axis horizontal, melalui titik $P(3, 0)$. Tentukan persamaan hiperbola tersebut

## Hint

The point $P(3, 0)$ lies on the transverse axis, so it is a vertex and $a = 3$. Then $e = \frac{c}{a}$ gives $c$ and $b^{2} = c^{2} - a^{2}$.

## Solution

The transverse axis is horizontal and $P(3, 0)$ lies on it, so $P$ is a vertex and

$$a = 3.$$

The eccentricity gives

$$e = \frac{c}{a} = \frac{5}{3} \quad\Longrightarrow\quad c = 5.$$

Then

$$b^{2} = c^{2} - a^{2} = 25 - 9 = 16.$$

Therefore the hyperbola is

$$\frac{x^{2}}{9} - \frac{y^{2}}{16} = 1,$$

with asymptotes $y = \pm\frac{4}{3}x$.
