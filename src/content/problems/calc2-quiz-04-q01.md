---
id: "calc2-quiz-04-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 4 Kalkulus 2 - Irisan Kerucut (Paket A dan B)"
paper_slug: "calc2-quiz-04"
question_number: 1
question_label: "A-1"
points: 30
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 4 Paket A.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 4 Paket A.pdf (p. 1)"
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Academic year and term are not printed on the sheet, which is dated 13 Maret 2026."
  - "The official sketch was redrawn as monochrome TikZ (pipeline/diagrams_src/calc2-quiz-04-q01-fig1.tex), compiled to SVG, and compared against the source crop."
---

## Problem

1. [30 poin] Tentukan titik puncak, fokus, garis direktris dari irisan kerucut parabola berikut, kemudian sketsakan berdasarkan informasi yang diperoleh.

$$5y^2 + 16x = 0$$

## Hint

Rewrite the equation in the standard form $(y-k)^2 = 4p(x-h)$, then read the vertex, focus, and directrix from $h$, $k$, and $p$.

## Solution

Isolate $y^2$:

$$5y^2 + 16x = 0 \Rightarrow 5y^2 = -16x \Rightarrow y^2 = -\frac{16}{5}x = 4\left(-\frac{4}{5}\right)x.$$

Comparing with $(y-k)^2 = 4p(x-h)$ gives $h = 0$, $k = 0$, and $p = -\frac{4}{5}$. Because $p < 0$, the parabola opens to the left.

- Vertex: $(h,k) = (0,0)$.
- Focus: $(h+p,k) = \left(-\frac{4}{5},0\right)$.
- Directrix: $x = h-p = \frac{4}{5}$.

![Parabola 5y^2 + 16x = 0 with vertex at the origin, focus at (-4/5, 0), and directrix x = 4/5](/diagrams/calc2-quiz-04-q01-fig1.svg)

## Rubric Notes

Official solution (from the source PDF, math in KaTeX):

Tulis ulang persamaan menjadi bentuk umum

$$5y^2 + 16x = 0 \qquad 5y^2 = -16x \qquad y^2 = -\frac{16}{5}x \qquad y^2 = 4\left(-\frac{4}{5}\right)x$$

Ini adalah parabola dengan bentuk standar $(y-k)^2 = 4p(x-h)$ dengan $k = 0$, $h = 0$, $p = -\frac{4}{5}$

Titik puncak: $(h,k) = (0,0)$

Titik fokus: $(h+p,k) = \left(0+\left(-\frac{4}{5}\right),0\right) = \left(-\frac{4}{5},0\right)$

Garis direktriks: $x = h-p = 0-\left(-\frac{4}{5}\right) = \frac{4}{5}$

Sketsa (lihat diagram pada bagian Solution).