---
id: "calc2-npc-lp-07-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 35
question_label: "B15"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan suatu irisan kerucut. Tentukan persamaan irisan kerucut baru yang terbentuk setelah diterapkan transformasi (translasi atau rotasi) yang diberikan, kemudian identifikasi unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan) pada sistem koordinat baru.

15. Diberikan lingkaran $x^{2} + y^{2} + 10x - 4y + 13 = 0$. Tentukan persamaan lingkaran baru setelah dirotasi 90 derajat searah jarum jam terhadap titik asal $(0, 0)$, kemudian identifikasi koordinat titik pusat dan panjang jari-jari lingkaran pada sistem koordinat baru.

## Hint

Complete the square to find the center and radius. A $90^\circ$ clockwise rotation about the origin maps $(x,y)$ to $(y,-x)$.

## Solution

Complete the square:

$$x^{2} + y^{2} + 10x - 4y + 13 = (x+5)^{2} + (y-2)^{2} - 16 = 0,$$

so the circle has center $(-5, 2)$ and radius $4$.

A rotation by $90^\circ$ clockwise about the origin maps $(x,y)$ to $(y,-x)$, so the center goes to $(2, 5)$. The radius is unchanged, hence the rotated circle is

$$(x-2)^{2} + (y-5)^{2} = 16.$$

- Center: $(2, 5)$
- Radius: $4$
