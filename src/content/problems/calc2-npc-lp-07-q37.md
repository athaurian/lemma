---
id: "calc2-npc-lp-07-q37"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 37
question_label: "B17"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q37.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan suatu irisan kerucut. Tentukan persamaan irisan kerucut baru yang terbentuk setelah diterapkan transformasi (translasi atau rotasi) yang diberikan, kemudian identifikasi unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan) pada sistem koordinat baru.

17. Diberikan elips $9x^{2} + 4y^{2} - 18x + 8y - 11 = 0$. Tentukan persamaan elips baru setelah dirotasi 90 derajat berlawanan arah jarum jam terhadap pusatnya, kemudian tentukan sumbu mayor, sumbu minor, dan fokus serta verteks pada sistem koordinat baru.

## Hint

Complete the squares to find the center and the semi-axes. A $90^\circ$ counterclockwise rotation about the center swaps the two axes.

## Solution

Complete the squares:

$$9x^{2} + 4y^{2} - 18x + 8y - 11 = 9(x-1)^{2} + 4(y+1)^{2} - 24 = 0,$$

that is

$$\frac{(x-1)^{2}}{8/3} + \frac{(y+1)^{2}}{6} = 1.$$

The ellipse has center $(1,-1)$, a vertical major axis of length $2\sqrt{6}$, a minor axis of length $\frac{4\sqrt{6}}{3}$, vertices $(1, -1 \pm \sqrt{6})$ and foci $\left(1, -1 \pm \frac{\sqrt{30}}{3}\right)$.

A rotation by $90^\circ$ counterclockwise about the center swaps the axes:

$$\frac{(x-1)^{2}}{6} + \frac{(y+1)^{2}}{8/3} = 1.$$

For the rotated ellipse:

- Major axis: $y = -1$, length $2\sqrt{6}$
- Minor axis: $x = 1$, length $\frac{4\sqrt{6}}{3}$
- Foci: $\left(1 \pm \frac{\sqrt{30}}{3}, -1\right)$
- Vertices: $(1 \pm \sqrt{6}, -1)$
