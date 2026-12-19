---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q14"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 14
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q14.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 25-27)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Ada berapa cara kita membayar 20 ribu jika kita mempunyai uang pecahan 5 ribu dan 10 ribu di mana urutan uangnya tidak diperhatikan?

## Hint

Order does not matter, so each denomination contributes an ordinary factor listing how many notes can be used: $1 + z^5 + z^{10} + \dots$ for 5 thousand and $1 + z^{10} + z^{20} + \dots$ for 10 thousand. Count the coefficient of $z^{20}$.

## Solution

A payment is a choice of $x_1$ notes of 5 thousand and $x_2$ notes of 10 thousand with

$$5x_1 + 10x_2 = 20.$$

The possible amounts paid with 5 thousand notes are $0, 5, 10, 15, 20, \dots$, encoded by

$$1 + z^5 + z^{10} + z^{15} + \dots,$$

and the possible amounts paid with 10 thousand notes are $0, 10, 20, 30, \dots$, encoded by

$$1 + z^{10} + z^{20} + z^{30} + \dots.$$

The number of ways is the coefficient of $z^{20}$ in the product:

$$(1 + z^5 + z^{10} + \dots)(1 + z^{10} + z^{20} + \dots) = \dots + z^0 z^{20} + z^{10} z^{10} + z^{20} z^0 + \dots = \dots + 3z^{20} + \dots$$

So there are $3$ ways: two 10-thousand notes, or two 5-thousand and one 10-thousand note, or four 5-thousand notes.
