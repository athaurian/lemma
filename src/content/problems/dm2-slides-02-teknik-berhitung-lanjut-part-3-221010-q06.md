---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 6
question_label: "Latihan 2 (2)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Selesaikan relasi rekurensi berikut dengan FP: $x_n = 3x_{n-1} + 4^{n-1}$ dengan $x_0 = 1$

## Hint

FP (fungsi pembangkit) is the generating function $G(z) = \sum_{n \ge 0} x_n z^n$. The forcing term gives $\sum_{n \ge 1} 4^{n-1} z^n = \frac{z}{1-4z}$.

## Solution

Let $G(z) = \sum_{n \ge 0} x_n z^n$. Multiply $x_n = 3x_{n-1} + 4^{n-1}$ by $z^n$ and sum over $n \ge 1$:

$$\sum_{n \ge 1} x_n z^n = 3 \sum_{n \ge 1} x_{n-1} z^n + \sum_{n \ge 1} 4^{n-1} z^n.$$

The last sum is $z \sum_{k \ge 0} 4^k z^k = \frac{z}{1-4z}$, so

$$G(z) - 1 = 3z G(z) + \frac{z}{1-4z}, \qquad (1-3z)G(z) = 1 + \frac{z}{1-4z} = \frac{1-3z}{1-4z}.$$

The factor $1-3z$ cancels:

$$G(z) = \frac{1}{1-4z} = \sum_{n \ge 0} 4^n z^n, \qquad x_n = 4^n.$$

Check: $x_0 = 1$ and $3 \cdot 4^{n-1} + 4^{n-1} = 4 \cdot 4^{n-1} = 4^n = x_n$.
