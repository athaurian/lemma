---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q18"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 18
question_label: "Latihan (slide 34)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q18.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The payment is assumed to be exact (the price is 20 with no change); allowing overpayment would give 36 ways."
---
## Problem

Sebuah vending machine, yang menjual minuman seharga 20, dapat menerima koin dengan nilai 1, 5 dan 10. Jika kita hanya memiliki 10 koin senilai 1, 3 koin senilai 5 dan 1 koin senilai 10, maka ada berapa banyak cara untuk membeli satu minuman dari mesin tersebut?

## Hint

A way to pay is a choice of $a$ one-coins, $b$ five-coins and $c$ ten-coins with $a + 5b + 10c = 20$, $0 \le a \le 10$, $0 \le b \le 3$, $0 \le c \le 1$. Count the coefficient of $z^{20}$ in $(1+z+\dots+z^{10})(1+z^5+z^{10}+z^{15})(1+z^{10})$.

## Solution

Let $a$, $b$, $c$ be the numbers of 1-coins, 5-coins and 10-coins inserted. The stock limits give

$$0 \le a \le 10, \qquad 0 \le b \le 3, \qquad 0 \le c \le 1,$$

and paying the price of 20 means

$$a + 5b + 10c = 20.$$

The corresponding generating function is

$$(1 + z + \dots + z^{10})(1 + z^5 + z^{10} + z^{15})(1 + z^{10}),$$

and the number of ways is the coefficient of $z^{20}$.

Split by $c$:

- $c = 1$: $a + 5b = 10$, so $(a,b) = (10,0), (5,1), (0,2)$, three ways
- $c = 0$: $a + 5b = 20$, so $(a,b) = (10,2), (5,3)$, two ways

In total there are $3 + 2 = 5$ ways to buy one drink.
