---
id: "dm2-worksheet-npc-ws-04-fp-q06"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 04 - Fungsi Pembangkit (Matematika Diskrit 2)"
paper_slug: "dm2-worksheet-npc-ws-04-fp"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-ws-04-fp-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/WS 04 FP.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Latihan 6. Gunakan fungsi pembangkit untuk mendapatkan jumlah cara mengambil 4 huruf dari kata MAHASISWA jika urutan huruf tidak diperhatikan?

## Hint

The word has A three times, S twice, and M, H, I, W once each. An unordered selection is a coefficient in the product of one factor per distinct letter, where the factor stops at the repetition count.

## Solution

The multiset of letters in MAHASISWA is A: 3, S: 2, and M, H, I, W: 1 each. Taking letters without regard to order, the generating function is

$$(1+z+z^2+z^3)(1+z+z^2)(1+z)^4,$$

where the exponent records how many copies of a letter are taken. Hence the number of 4-letter selections is the coefficient of $z^4$. First

$$(1+z+z^2+z^3)(1+z+z^2) = 1 + 2z + 3z^2 + 3z^3 + 2z^4 + z^5,$$

and with $(1+z)^4 = 1 + 4z + 6z^2 + 4z^3 + z^4$:

$$[z^4] = 1\cdot1 + 2\cdot4 + 3\cdot6 + 3\cdot4 + 2\cdot1 = 1 + 8 + 18 + 12 + 2 = 41.$$

So there are 41 ways.
