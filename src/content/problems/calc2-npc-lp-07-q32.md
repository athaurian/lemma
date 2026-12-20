---
id: "calc2-npc-lp-07-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 32
question_label: "B12"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan suatu irisan kerucut. Tentukan persamaan irisan kerucut baru yang terbentuk setelah diterapkan transformasi (translasi atau rotasi) yang diberikan, kemudian identifikasi unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan) pada sistem koordinat baru.

12. Diberikan parabola $y^{2} - 4y - 8x + 20 = 0$. Tentukan persamaan parabola baru yang terbentuk setelah ditranslasi sejauh $(-3, 2)$, kemudian identifikasi verteks, fokus, dan direktriks pada sistem koordinat baru.

## Hint

Complete the square first to read off the vertex, focus and directrix. A translation by $(h,k)$ replaces $(x,y)$ by $(x-h, y-k)$ in the equation.

## Solution

Complete the square:

$$y^{2} - 4y - 8x + 20 = (y-2)^{2} - 8(x-2) = 0,$$

so the parabola is $(y-2)^{2} = 8(x-2)$ with vertex $(2,2)$, focus $(4,2)$ and directrix $x = 0$.

Translating by $(-3, 2)$ sends each point to $(x-3, y+2)$, which is the same as replacing $(x,y)$ by $(x+3, y-2)$ in the equation:

$$(y-4)^{2} = 8(x+1).$$

The translated parabola has:

- Vertex: $(-1, 4)$
- Focus: $(1, 4)$
- Directrix: $x = -3$
