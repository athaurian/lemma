---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 4
question_label: "Latihan 1 (3)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Selesaikan relasi rekurensi berikut dengan FP: $x_n = 5x_{n-1} - 6x_{n-2}$ dengan $x_0 = 1$, $x_1 = 0$

## Hint

With $G(z) = \sum_{n \ge 0} x_n z^n$, sum the recurrence over $n \ge 2$ so that both shifted sums start from known terms. Then factor $1-5z+6z^2$ and use partial fractions.

## Solution

Let $G(z) = \sum_{n \ge 0} x_n z^n$. Multiply $x_n = 5x_{n-1} - 6x_{n-2}$ by $z^n$ and sum over $n \ge 2$:

$$\sum_{n \ge 2} x_n z^n = 5 \sum_{n \ge 2} x_{n-1} z^n - 6 \sum_{n \ge 2} x_{n-2} z^n.$$

The sums become

$$\sum_{n \ge 2} x_n z^n = G(z) - x_0 - x_1 z = G(z) - 1,$$

$$\sum_{n \ge 2} x_{n-1} z^n = z(G(z) - x_0) = z(G(z) - 1), \qquad \sum_{n \ge 2} x_{n-2} z^n = z^2 G(z).$$

Hence

$$G(z) - 1 = 5z(G(z) - 1) - 6z^2 G(z),$$

$$G(z)(1 - 5z + 6z^2) = 1 - 5z, \qquad G(z) = \frac{1-5z}{(1-2z)(1-3z)}.$$

Partial fractions:

$$\frac{1-5z}{(1-2z)(1-3z)} = \frac{A}{1-2z} + \frac{B}{1-3z}, \qquad A(1-3z) + B(1-2z) = 1-5z.$$

Comparing coefficients, $A + B = 1$ and $-3A - 2B = -5$, which gives $A = 3$ and $B = -2$. Therefore

$$G(z) = \frac{3}{1-2z} - \frac{2}{1-3z} = \sum_{n \ge 0} \left(3 \cdot 2^n - 2 \cdot 3^n\right) z^n,$$

$$x_n = 3 \cdot 2^n - 2 \cdot 3^n.$$

Check: $x_0 = 3 - 2 = 1$ and $x_1 = 6 - 6 = 0$, matching the initial conditions.
