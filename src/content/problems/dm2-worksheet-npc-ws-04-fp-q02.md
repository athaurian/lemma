---
id: "dm2-worksheet-npc-ws-04-fp-q02"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 04 - Fungsi Pembangkit (Matematika Diskrit 2)"
paper_slug: "dm2-worksheet-npc-ws-04-fp"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-ws-04-fp-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/WS 04 FP.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Latihan 2: Dengan langkah yang sama, carilah solusi untuk relasi rekurensi $a_n = 3a_{n-1} + 4^{n-1}$ untuk $n > 0$ dengan $a_0 = 1$

## Hint

Multiply the recurrence by $z^n$, sum over $n \ge 1$, and rewrite every sum through $G(z) = \sum_{n\ge0} a_n z^n$.

## Solution

Let $G(z) = \sum_{n\ge0} a_n z^n$. Multiplying $a_n = 3a_{n-1} + 4^{n-1}$ by $z^n$ and summing over $n \ge 1$:

$$\sum_{n\ge1} a_n z^n = 3\sum_{n\ge1} a_{n-1} z^n + \sum_{n\ge1} 4^{n-1} z^n.$$

The three sums are $G(z) - a_0$, $zG(z)$, and $z\sum_{n\ge1}(4z)^{n-1} = \frac{z}{1-4z}$, so

$$G(z) - 1 = 3zG(z) + \frac{z}{1-4z}.$$

Collecting $G(z)$:

$$G(z)(1 - 3z) = 1 + \frac{z}{1-4z} = \frac{1 - 3z}{1-4z},$$

hence $G(z) = \frac{1}{1-4z}$ and therefore $a_n = 4^n$.

Check: $a_0 = 1 = 4^0$, and $3 \cdot 4^{n-1} + 4^{n-1} = 4 \cdot 4^{n-1} = 4^n$ satisfies the recurrence.
