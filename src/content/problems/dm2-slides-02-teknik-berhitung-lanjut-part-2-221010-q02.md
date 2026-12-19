---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-2-221010-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 2)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-2-221010"
question_number: 2
question_label: "Slide 38-39"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-2-221010-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 2) 221010.pdf (p. 38)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 2) 221010.pdf (p. 39)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example with a caution. The deck prints no academic year, term, or point weights."
---

## Problem

Tentukan closed form dari fungsi pembangkit untuk barisan: $H_n = \langle 1, -2, 4, -8, 16, \dots \rangle$

## Hint

Each term is $-2$ times the previous one, so the sequence is geometric. Sum the geometric series with ratio $c = -2$.

## Solution

The sequence is geometric with ratio $c = -2$, that is $H_n = (-2)^n$. For a geometric sequence the generating function is
$$H(z) = \sum_{n \ge 0} (-2)^n z^n = \frac{1}{1 - (-2)z} = \frac{1}{1 + 2z}.$$

A caution from the slide: writing $H_n = F_n \cdot G_n$ with $F_n = 2^n$ and $G_n = (-1)^n$ and then multiplying their generating functions,
$$\frac{1}{1 - 2z} \cdot \frac{1}{1 + z} = \frac{1}{(1 - 2z)(1 + z)},$$
gives the wrong answer. The product of two generating functions produces the convolution of the sequences, not the generating function of their elementwise product. Hence the correct closed form is $\dfrac{1}{1 + 2z}$.
