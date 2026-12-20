---
id: "calc2-npc-lp-07-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 36
question_label: "B16"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan suatu irisan kerucut. Tentukan persamaan irisan kerucut baru yang terbentuk setelah diterapkan transformasi (translasi atau rotasi) yang diberikan, kemudian identifikasi unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan) pada sistem koordinat baru.

16. Diberikan parabola $y^{2} + 6y - 4x + 1 = 0$. Tentukan persamaan parabola baru setelah ditranslasi sejauh $(2, -3)$, kemudian tentukan verteks, fokus, dan direktriks pada sistem koordinat baru tersebut.

## Hint

Complete the square to read off the vertex, focus and directrix. A translation by $(h,k)$ replaces $(x,y)$ by $(x-h, y-k)$.

## Solution

Complete the square:

$$y^{2} + 6y - 4x + 1 = (y+3)^{2} - 4(x+2) = 0,$$

so the parabola is $(y+3)^{2} = 4(x+2)$ with vertex $(-2,-3)$, focus $(-1,-3)$ and directrix $x = -3$.

Translating by $(2, -3)$ replaces $(x,y)$ by $(x-2, y+3)$:

$$(y+6)^{2} = 4x.$$

For the translated parabola:

- Vertex: $(0, -6)$
- Focus: $(1, -6)$
- Directrix: $x = -1$
