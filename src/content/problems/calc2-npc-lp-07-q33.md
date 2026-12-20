---
id: "calc2-npc-lp-07-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 33
question_label: "B13"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan suatu irisan kerucut. Tentukan persamaan irisan kerucut baru yang terbentuk setelah diterapkan transformasi (translasi atau rotasi) yang diberikan, kemudian identifikasi unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan) pada sistem koordinat baru.

13. Diberikan elips $4x^{2} + 9y^{2} + 18y - 16x - 11 = 0$. Tentukan persamaan elips baru setelah dirotasi 90 derajat berlawanan arah jarum jam terhadap pusatnya, kemudian identifikasi sumbu mayor, sumbu minor, fokus, dan verteks pada sistem koordinat baru.

## Hint

Complete the squares to find the center and the two semi-axes. A $90^\circ$ counterclockwise rotation about the center swaps the two axes.

## Solution

Complete the squares:

$$4x^{2} + 9y^{2} + 18y - 16x - 11 = 4(x-2)^{2} + 9(y+1)^{2} - 36 = 0,$$

that is

$$\frac{(x-2)^{2}}{9} + \frac{(y+1)^{2}}{4} = 1.$$

The ellipse has center $(2,-1)$, a horizontal major axis of length $6$, a minor axis of length $4$, vertices $(2 \pm 3, -1)$ and foci $(2 \pm \sqrt{5}, -1)$.

A rotation by $90^\circ$ counterclockwise about the center maps $(u,v) = (x-2, y+1)$ to $(-v, u)$, which swaps the two axes:

$$\frac{(x-2)^{2}}{4} + \frac{(y+1)^{2}}{9} = 1.$$

For the rotated ellipse:

- Major axis: $x = 2$, length $6$
- Minor axis: $y = -1$, length $4$
- Foci: $(2, -1 \pm \sqrt{5})$
- Vertices: $(2, 2)$ and $(2, -4)$
