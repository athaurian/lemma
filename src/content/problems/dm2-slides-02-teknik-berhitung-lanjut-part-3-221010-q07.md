---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 7
question_label: "Latihan 2 (3)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints the recurrence, the deck prints no answer for this Latihan item."
---
## Problem

Selesaikan relasi rekurensi berikut dengan FP: $x_n = x_{n-1} + 2x_{n-2} + 2^n$ dengan $x_0 = 4$, $x_1 = 12$

## Hint

With $G(z) = \sum_{n \ge 0} x_n z^n$, sum over $n \ge 2$. The forcing term $2^n$ resonates with the root $2$ of the characteristic factor $(1-2z)(1+z)$, the partial fractions include a repeated factor $\frac{1}{(1-2z)^2}$.

## Solution

Let $G(z) = \sum_{n \ge 0} x_n z^n$. Multiply $x_n = x_{n-1} + 2x_{n-2} + 2^n$ by $z^n$ and sum over $n \ge 2$:

$$G(z) - x_0 - x_1 z = z(G(z) - x_0) + 2z^2 G(z) + \sum_{n \ge 2} 2^n z^n.$$

Using $\sum_{n \ge 2} 2^n z^n = \frac{2z}{1-2z} - 2z$ and the initial values $x_0 = 4$, $x_1 = 12$:

$$G(z)(1 - z - 2z^2) = 4 + 12z - 4z - 2z + \frac{2z}{1-2z} = 4 + 6z + \frac{2z}{1-2z}.$$

Put the right side over $1-2z$:

$$(4+6z)(1-2z) + 2z = 4 - 12z^2,$$

hence, because $1 - z - 2z^2 = (1-2z)(1+z)$,

$$G(z) = \frac{4-12z^2}{(1-2z)^2(1+z)}.$$

Partial fractions:

$$\frac{4-12z^2}{(1-2z)^2(1+z)} = \frac{A}{1+z} + \frac{B}{1-2z} + \frac{C}{(1-2z)^2},$$

$$A(1-2z)^2 + B(1+z)(1-2z) + C(1+z) = 4 - 12z^2.$$

Setting $z = -1$ gives $9A = -8$ and $A = -\frac{8}{9}$. Setting $z = \frac{1}{2}$ gives $\frac{3}{2}C = 1$ and $C = \frac{2}{3}$. The $z^2$ coefficients satisfy $4A - 2B = -12$, which yields $-\frac{32}{9} - 2B = -12$ and $B = \frac{38}{9}$. Therefore

$$G(z) = -\frac{8}{9}\cdot\frac{1}{1+z} + \frac{38}{9}\cdot\frac{1}{1-2z} + \frac{2}{3}\cdot\frac{1}{(1-2z)^2}.$$

Using $\frac{1}{(1-2z)^2} = \sum_{n \ge 0} (n+1)2^n z^n$,

$$x_n = -\frac{8}{9}(-1)^n + \frac{38}{9}2^n + \frac{2}{3}(n+1)2^n = -\frac{8}{9}(-1)^n + \frac{6n+44}{9}\,2^n.$$

Check: $x_0 = -\frac{8}{9} + \frac{44}{9} = 4$ and $x_1 = \frac{8}{9} + \frac{100}{9} = 12$.
