---
id: "dm2-worksheet-npc-ws-04-fp-q05"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 04 - Fungsi Pembangkit (Matematika Diskrit 2)"
paper_slug: "dm2-worksheet-npc-ws-04-fp"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-ws-04-fp-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/WS 04 FP.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Latihan 5. Gunakan fungsi pembangkit untuk mendapatkan jumlah cara membagi 10 balon yang identik kepada 4 anak, dimana tiap anak diberikan minimal dua balon.

## Hint

The share of one child is $z^2 + z^3 + z^4 + \cdots$. Multiply four such factors and read the coefficient of $z^{10}$.

## Solution

Since each child gets at least two balloons, the generating function for one child's share is

$$z^2 + z^3 + z^4 + \cdots = \frac{z^2}{1-z}.$$

For four children:

$$\left(\frac{z^2}{1-z}\right)^4 = \frac{z^8}{(1-z)^4}.$$

The number of distributions is

$$[z^{10}]\frac{z^8}{(1-z)^4} = [z^2](1-z)^{-4} = \binom{2+3}{3} = \binom{5}{3} = 10.$$

Equivalently, hand two balloons to each child first, then distribute the remaining two identical balloons freely among four children: $\binom{2+4-1}{4-1} = \binom{5}{3} = 10$.
