---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 9
question_label: "Latihan 3 (2)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q09.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no answer for this Latihan item."
---
## Problem

Selesaikan relasi rekurensi berikut dengan FP: $x_n = 4x_{n-1} - 3x_{n-2} + n$ dengan $x_0 = 1$, $x_1 = 2$

## Hint

Sum over $n \ge 2$ with $G(z) = \sum_{n \ge 0} x_n z^n$. The forcing term requires $\sum_{n \ge 2} n z^n = \frac{z}{(1-z)^2} - z$, and the root $1$ repeats, so the partial fractions include $\frac{1}{(1-z)^3}$.

## Solution

Let $G(z) = \sum_{n \ge 0} x_n z^n$. Multiply by $z^n$ and sum over $n \ge 2$:

$$G(z) - 1 - 2z = 4z(G(z) - 1) - 3z^2 G(z) + \sum_{n \ge 2} n z^n.$$

Since $\sum_{n \ge 2} n z^n = \frac{z}{(1-z)^2} - z$,

$$G(z)(1 - 4z + 3z^2) = 1 - 3z + \frac{z}{(1-z)^2}.$$

Since $1 - 4z + 3z^2 = (1-z)(1-3z)$, over $(1-z)^2$:

$$(1-3z)(1-z)^2 + z = 1 - 4z + 7z^2 - 3z^3,$$

$$G(z) = \frac{1 - 4z + 7z^2 - 3z^3}{(1-z)^3(1-3z)}.$$

Partial fractions:

$$G(z) = \frac{5/8}{1-z} - \frac{1/4}{(1-z)^2} - \frac{1/2}{(1-z)^3} + \frac{9/8}{1-3z}.$$

Using $\frac{1}{(1-z)^2} = \sum_{n \ge 0}(n+1)z^n$ and $\frac{1}{(1-z)^3} = \sum_{n \ge 0}\binom{n+2}{2} z^n$,

$$x_n = \frac{9}{8}\,3^n + \frac{5}{8} - \frac{n+1}{4} - \frac{1}{2}\binom{n+2}{2} = \frac{9}{8}\,3^n - \frac{n^2}{4} - n - \frac{1}{8}.$$

Check: $x_0 = 1$ and $x_1 = \frac{27}{8} - \frac{1}{4} - 1 - \frac{1}{8} = 2$.
