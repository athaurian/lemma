---
id: dm1-worksheet-latihan-kombinatorik-q12
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Kombinatorik (Worksheet Discrete Mathematics 1)
paper_slug: dm1-worksheet-latihan-kombinatorik
question_number: 12
question_label: 12a-b
points: null
language: id
topics:
- permutations-and-combinations
- counting-rules
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-worksheet-latihan-kombinatorik-q12.py
source_files:
- md_01/worksheets/latihan_kombinatorik.pdf (p. 2)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Part b is solved by reading 'seekor induk tupai saja' as a hole that holds the mother alone, so the six children choose among the other nine holes. If children could share the mother's hole, the count would be $10^7$.
duplicate_of: null
also_appeared_in:
- dm1-uas-2023-q07
---

## Problem

Keluarga tupai yang terdiri atas seekor induk tupai dan enam ekor anaknya tinggal di sebuah pohon yang sangat besar. Semua tupai tersebut dapat dibedakan satu sama lainnya. Di pohon tersebut ada 10 lubang berbeda untuk tempat berteduh para tupai. Tupai-tupai ini suka makan biji kenari. Induk tupai telah memiliki persediaan 16 biji kenari dengan bentuk dan ukuran yang sama (tidak dapat dibedakan) untuk dibagikan kepada keenam ekor anaknya.

a. Tentukan banyaknya cara untuk membagikan 16 biji kenari kepada enam ekor anak tupai jika setiap anak tupai mendapatkan setidaknya satu biji kenari.

b. Kebetulan hari sedang hujan, semua tupai harus berteduh di dalam lubang pohon. Tentukan banyaknya cara untuk memetakan setiap tupai (induk dan anak-anaknya) ke dalam 10 lubang pohon yang tersedia. Diketahui setiap lubang pohon cukup untuk menampung seekor induk tupai saja atau hingga enam ekor anak tupai.

## Hint

For part a, give every child one walnut first and distribute the rest with stars and bars. For part b, place the mother first and then send each distinguishable child to a hole that is not the mother's.

## Solution

**Part a.** The 16 walnuts are identical and the 6 children are distinguishable. Give each child one walnut, leaving 10 walnuts. If child $i$ receives $x_i \ge 1$ walnuts in total, write $y_i = x_i - 1 \ge 0$. Then $y_1 + \cdots + y_6 = 10$, and the number of nonnegative solutions is

$$\binom{10 + 6 - 1}{6 - 1} = \binom{15}{5} = \boxed{3003}.$$

**Part b.** The mother occupies one of the 10 holes, which gives 10 choices. A hole that holds the mother holds only the mother, so each of the 6 distinguishable children can be mapped to any of the remaining 9 holes, independently, which gives $9^6$ mappings. The total is

$$10 \cdot 9^6 = 10 \cdot 531441 = \boxed{5314410}.$$
