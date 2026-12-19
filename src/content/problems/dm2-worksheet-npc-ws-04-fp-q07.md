---
id: "dm2-worksheet-npc-ws-04-fp-q07"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 04 - Fungsi Pembangkit (Matematika Diskrit 2)"
paper_slug: "dm2-worksheet-npc-ws-04-fp"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-ws-04-fp-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/WS 04 FP.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Latihan 7. Gunakan fungsi pembangkit untuk mendapatkan jumlah cara mengambil 4 huruf dari kata MAHASISWA jika urutan huruf diperhatikan?

## Hint

For ordered words use the exponential generating function with one factor per letter, $1 + z + \frac{z^2}{2!} + \cdots + \frac{z^{m}}{m!}$ for a letter available $m$ times. The answer is $4!$ times the coefficient of $z^4$.

## Solution

With order counted, the exponential generating function is

$$E(z) = \left(1+z+\frac{z^2}{2!}+\frac{z^3}{3!}\right)\left(1+z+\frac{z^2}{2!}\right)(1+z)^4,$$

and the number of 4-letter words is $4![z^4]E(z)$.

Multiplying the two bounded factors:

$$\left(1+z+\frac{z^2}{2}+\frac{z^3}{6}\right)\left(1+z+\frac{z^2}{2}\right) = 1 + 2z + 2z^2 + \frac{7}{6}z^3 + \frac{5}{12}z^4 + \frac{1}{12}z^5.$$

With $(1+z)^4 = 1 + 4z + 6z^2 + 4z^3 + z^4$:

$$[z^4]E(z) = 1\cdot1 + 2\cdot4 + 2\cdot6 + \frac{7}{6}\cdot4 + \frac{5}{12}\cdot1 = 21 + \frac{14}{3} + \frac{5}{12} = \frac{313}{12},$$

so the number of words is

$$4! \cdot \frac{313}{12} = 24 \cdot \frac{313}{12} = 626.$$
