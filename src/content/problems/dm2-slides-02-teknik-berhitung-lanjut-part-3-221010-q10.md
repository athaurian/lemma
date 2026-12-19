---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 10
question_label: "Latihan 3 (3)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q10.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Selesaikan relasi rekurensi berikut dengan menggunakan FP: $x_n = 2x_{n-1} + 3^n$ dengan $x_0 = 5$

## Hint

FP (fungsi pembangkit) is the generating function $G(z) = \sum_{n \ge 0} x_n z^n$. The forcing term gives $\sum_{n \ge 1} 3^n z^n = \frac{3z}{1-3z}$.

## Solution

Let $G(z) = \sum_{n \ge 0} x_n z^n$. Multiply $x_n = 2x_{n-1} + 3^n$ by $z^n$ and sum over $n \ge 1$:

$$G(z) - 5 = 2z G(z) + \frac{3z}{1-3z},$$

$$(1-2z)G(z) = 5 + \frac{3z}{1-3z} = \frac{5 - 12z}{1-3z}, \qquad G(z) = \frac{5-12z}{(1-2z)(1-3z)}.$$

Partial fractions:

$$\frac{5-12z}{(1-2z)(1-3z)} = \frac{A}{1-2z} + \frac{B}{1-3z}, \qquad A(1-3z) + B(1-2z) = 5 - 12z.$$

Comparing coefficients, $A + B = 5$ and $-3A - 2B = -12$, so $B = 2$ and $A = 3$. Hence

$$G(z) = \frac{3}{1-3z} + \frac{2}{1-2z} = \sum_{n \ge 0} \left(3^{n+1} + 2^{n+1}\right) z^n,$$

$$x_n = 3^{n+1} + 2^{n+1}.$$

Check: $x_0 = 3 + 2 = 5$ and $2x_{n-1} + 3^n = 2(3^n + 2^n) + 3^n = 3^{n+1} + 2^{n+1} = x_n$.
