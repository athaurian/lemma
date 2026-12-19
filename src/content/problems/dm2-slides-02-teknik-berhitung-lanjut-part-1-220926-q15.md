---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q15"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 15
question_label: "Slide 38"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q15.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 38)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (answer on slide 39). The deck prints no academic year, term, or point weights."
  - "Slide 39 prints alpha_{1,2} = -3 where alpha_{1,0} is meant, and b_{1,0} instead of alpha_{1,0}. The final answer (-3 + 7n)3^n is correct."
---

## Problem

Tentukan solusi umum untuk relasi rekurensi berikut ini: $x_n = 6x_{n-1} - 9x_{n-2}$, untuk $n > 1$ dengan $x_0 = -3$ dan $x_1 = 12$.

## Hint

The characteristic polynomial is a perfect square, so the general solution carries a factor $(a + bn)3^n$.

## Solution

Langkah 1. $x_n - 6x_{n-1} + 9x_{n-2} = 0$ gives $r^2 - 6r + 9 = 0$.

Langkah 2. $r^2 - 6r + 9 = (r-3)(r-3) = 0$. The root is $r_1 = 3$ with multiplicity $m_1 = 2$.

Langkah 3. The repeated root gives
$$x_n = (\alpha_{1,0} + \alpha_{1,1}n)3^n.$$

Langkah 4. From $x_0 = -3$: $\alpha_{1,0}3^0 = -3$, so $\alpha_{1,0} = -3$. From $x_1 = 12$:
$$(\alpha_{1,0} + \alpha_{1,1}\cdot 1)3^1 = 12 \implies (-3 + \alpha_{1,1})\cdot 3 = 12 \implies \alpha_{1,1} = 7.$$
Hence
$$x_n = \boxed{(-3 + 7n)3^n}.$$