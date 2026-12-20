---
id: "calc2-npc-lp-06-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 31
question_label: "B11"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat berikut. Sketsakan grafiknya beserta unsur-unsur pentingnya.

Elips, pusat $(0, 0)$, eksentrisitas $e = \frac{3}{5}$, panjang sumbu mayor = $10$, sumbu mayor horizontal. Tentukan persamaan elips tersebut

## Hint

The major axis is horizontal with length $2a = 10$, and $e = \frac{c}{a}$. Then $b^{2} = a^{2} - c^{2}$.

## Solution

The major axis is horizontal and has length $10$, so

$$2a = 10 \quad\Longrightarrow\quad a = 5.$$

The eccentricity gives

$$e = \frac{c}{a} = \frac{3}{5} \quad\Longrightarrow\quad c = 3.$$

Then

$$b^{2} = a^{2} - c^{2} = 25 - 9 = 16.$$

Therefore the ellipse is

$$\frac{x^{2}}{25} + \frac{y^{2}}{16} = 1.$$
