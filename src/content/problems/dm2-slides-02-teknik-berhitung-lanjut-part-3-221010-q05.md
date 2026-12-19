---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 5
question_label: "Latihan 2 (1)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Selesaikan relasi rekurensi berikut dengan FP: $x_n = 3x_{n-1} + 2$ dengan $x_0 = 1$

## Hint

FP (fungsi pembangkit) is the generating function $G(z) = \sum_{n \ge 0} x_n z^n$. The constant forcing term contributes $\sum_{n \ge 1} 2z^n = \frac{2z}{1-z}$.

## Solution

Let $G(z) = \sum_{n \ge 0} x_n z^n$. Multiply $x_n = 3x_{n-1} + 2$ by $z^n$ and sum over $n \ge 1$:

$$\sum_{n \ge 1} x_n z^n = 3 \sum_{n \ge 1} x_{n-1} z^n + 2 \sum_{n \ge 1} z^n.$$

With $\sum_{n \ge 1} x_n z^n = G(z) - 1$, $\sum_{n \ge 1} x_{n-1} z^n = zG(z)$ and $\sum_{n \ge 1} z^n = \frac{z}{1-z}$:

$$G(z) - 1 = 3z G(z) + \frac{2z}{1-z}, \qquad (1-3z)G(z) = \frac{1+z}{1-z},$$

$$G(z) = \frac{1+z}{(1-z)(1-3z)}.$$

Partial fractions:

$$\frac{1+z}{(1-z)(1-3z)} = \frac{A}{1-z} + \frac{B}{1-3z}, \qquad A(1-3z) + B(1-z) = 1+z.$$

Comparing coefficients, $A + B = 1$ and $-3A - B = 1$, so $A = -1$ and $B = 2$. Hence

$$G(z) = \frac{-1}{1-z} + \frac{2}{1-3z} = \sum_{n \ge 0} \left(2 \cdot 3^n - 1\right) z^n,$$

$$x_n = 2 \cdot 3^n - 1.$$

Check: $x_0 = 2 - 1 = 1$ and $3x_{n-1} + 2 = 3(2 \cdot 3^{n-1} - 1) + 2 = 2 \cdot 3^n - 1 = x_n$.
