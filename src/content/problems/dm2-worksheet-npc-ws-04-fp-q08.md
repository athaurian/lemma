---
id: "dm2-worksheet-npc-ws-04-fp-q08"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 04 - Fungsi Pembangkit (Matematika Diskrit 2)"
paper_slug: "dm2-worksheet-npc-ws-04-fp"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-ws-04-fp-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/WS 04 FP.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Latihan 8. (jika urutan tidak diperhatikan) Gunakan fungsi pembangkit untuk mendapatkan cara membayar uang sebanyak 100 rupiah dengan menggunakan pecahan 5, 10, 20 dan 50 rupiah

## Hint

For unordered payments use one geometric factor per denomination, $1/(1-z^d)$, and read the coefficient of $z^{100}$.

## Solution

A payment is a choice of how many 5s, 10s, 20s and 50s are used, so the generating function is

$$P(z) = \frac{1}{(1-z^5)(1-z^{10})(1-z^{20})(1-z^{50})},$$

and the number of payments is $[z^{100}]P(z)$.

Summing over the number of 50s, the remaining amount $100 - 50d_{50}$ must be paid with 5, 10 and 20:

- two 50s: nothing remains, 1 way
- one 50: pay 50 with 5, 10, 20, that is $a + 2b + 4c = 10$, giving $\sum_{c=0}^{2}(6 - 2c) = 6+4+2 = 12$ ways
- no 50: pay 100, that is $a + 2b + 4c = 20$, giving $\sum_{c=0}^{5}(11 - 2c) = 11+9+7+5+3+1 = 36$ ways

Total: $1 + 12 + 36 = 49$.
