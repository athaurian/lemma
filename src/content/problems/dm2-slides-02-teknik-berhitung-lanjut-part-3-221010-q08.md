---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 8
question_label: "Latihan 3 (1)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no answer for this Latihan item."
---
## Problem

Selesaikan relasi rekurensi berikut dengan menggunakan Fungsi Pembangkit (FP): $x_n = 2x_{n-1} + 3x_{n-2} + 4^n + 6$, $n>1$, dengan $x_0 = 20$, $x_1 = 60$

## Hint

Sum over $n \ge 2$ with $G(z) = \sum_{n \ge 0} x_n z^n$. Both forcing terms $4^n$ and $6$ are summed from $n = 2$, so subtract their $n = 0, 1$ terms. The denominator factors as $(1-3z)(1+z)(1-4z)(1-z)$.

## Solution

Let $G(z) = \sum_{n \ge 0} x_n z^n$. Multiply by $z^n$ and sum over $n \ge 2$:

$$G(z) - 20 - 60z = 2z(G(z) - 20) + 3z^2 G(z) + \sum_{n \ge 2} 4^n z^n + 6\sum_{n \ge 2} z^n.$$

Since $\sum_{n \ge 2} 4^n z^n = \frac{16z^2}{1-4z}$ and $\sum_{n \ge 2} z^n = \frac{z^2}{1-z}$,

$$G(z)(1 - 2z - 3z^2) = 20 + 20z + \frac{16z^2}{1-4z} + \frac{6z^2}{1-z}.$$

With $1 - 2z - 3z^2 = (1-3z)(1+z)$, put the right side over $(1-4z)(1-z)$:

$$(20+20z)(1-4z)(1-z) + 16z^2(1-z) + 6z^2(1-4z) = 20 - 80z + 2z^2 + 40z^3,$$

$$G(z) = \frac{20 - 80z + 2z^2 + 40z^3}{(1-3z)(1+z)(1-4z)(1-z)}.$$

Partial fractions give

$$G(z) = \frac{67/4}{1-3z} + \frac{31/20}{1+z} + \frac{16/5}{1-4z} - \frac{3/2}{1-z},$$

for example, multiplying by $1+z$ and setting $z = -1$ gives $B = \frac{31}{20}$, and setting $z = \frac{1}{4}$ gives $C = \frac{16}{5}$. Therefore

$$x_n = \frac{67}{4}\,3^n + \frac{31}{20}\,(-1)^n + \frac{16}{5}\,4^n - \frac{3}{2}.$$

Check: $x_0 = \frac{67}{4} + \frac{31}{20} + \frac{16}{5} - \frac{3}{2} = 20$ and $x_1 = \frac{201}{4} - \frac{31}{20} + \frac{64}{5} - \frac{3}{2} = 60$.
