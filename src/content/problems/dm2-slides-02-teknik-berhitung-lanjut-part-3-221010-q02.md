---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 2
question_label: "Latihan 1 (1)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Selesaikan relasi rekurensi berikut dengan FP: $x_n = 3x_{n-1}$ dengan $x_0 = 2$

## Hint

FP (fungsi pembangkit) is the generating function $G(z) = \sum_{n \ge 0} x_n z^n$. Multiply by $z^n$, sum over $n \ge 1$, and solve the resulting equation for $G(z)$.

## Solution

Let $G(z) = \sum_{n \ge 0} x_n z^n$. Multiplying $x_n = 3x_{n-1}$ by $z^n$ and summing over $n \ge 1$,

$$\sum_{n \ge 1} x_n z^n = 3 \sum_{n \ge 1} x_{n-1} z^n.$$

Using $\sum_{n \ge 1} x_n z^n = G(z) - x_0$ and $\sum_{n \ge 1} x_{n-1} z^n = z G(z)$,

$$G(z) - 2 = 3z G(z), \qquad G(z) = \frac{2}{1-3z}.$$

Since $\frac{1}{1-3z} = \sum_{n \ge 0} 3^n z^n$,

$$x_n = 2 \cdot 3^n.$$
