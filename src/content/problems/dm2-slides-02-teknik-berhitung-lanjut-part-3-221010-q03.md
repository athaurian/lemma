---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 3
question_label: "Latihan 1 (2)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Selesaikan relasi rekurensi berikut dengan FP: $x_n = 7x_{n-1}$ dengan $x_0 = 5$

## Hint

FP (fungsi pembangkit) is the generating function $G(z) = \sum_{n \ge 0} x_n z^n$. Multiply by $z^n$, sum over $n \ge 1$, and solve the resulting equation for $G(z)$.

## Solution

Let $G(z) = \sum_{n \ge 0} x_n z^n$. Multiplying $x_n = 7x_{n-1}$ by $z^n$ and summing over $n \ge 1$,

$$\sum_{n \ge 1} x_n z^n = 7 \sum_{n \ge 1} x_{n-1} z^n.$$

Using $\sum_{n \ge 1} x_n z^n = G(z) - x_0$ and $\sum_{n \ge 1} x_{n-1} z^n = z G(z)$,

$$G(z) - 5 = 7z G(z), \qquad G(z) = \frac{5}{1-7z}.$$

Since $\frac{1}{1-7z} = \sum_{n \ge 0} 7^n z^n$,

$$x_n = 5 \cdot 7^n.$$
