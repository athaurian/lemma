---
id: "dm2-worksheet-npc-ws-04-fp-q04"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 04 - Fungsi Pembangkit (Matematika Diskrit 2)"
paper_slug: "dm2-worksheet-npc-ws-04-fp"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-ws-04-fp-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/WS 04 FP.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Latihan 4. Apa fungsi pembangkit untuk barisan $\{a_k\}$, dimana $a_k$ merupakan jumlah solusi dari $x_1 + x_2 + x_3 = k$ jika $x_1, x_2, x_3$ merupakan bilangan bulat tidak negatif yang memenuhi $x_1 \ge 2$, $0 \le x_2 \le 3$, dan $2 \le x_3 \le 5$

## Hint

Give each variable its own factor. The allowed values of $x_i$ become the exponents in that factor, and the coefficient of $z^k$ in the product counts the solutions.

## Solution

The allowed values contribute one factor each:

- $x_1 \ge 2$: $z^2 + z^3 + z^4 + \cdots = \frac{z^2}{1-z}$
- $0 \le x_2 \le 3$: $1 + z + z^2 + z^3$
- $2 \le x_3 \le 5$: $z^2 + z^3 + z^4 + z^5$

A term of the product picks one allowed value per variable and records their sum in the exponent, so

$$A(z) = \frac{z^2}{1-z}(1+z+z^2+z^3)(z^2+z^3+z^4+z^5) = \frac{z^4(1+z+z^2+z^3)^2}{1-z} = \frac{z^4(1-z^4)^2}{(1-z)^3},$$

and $a_k = [z^k]A(z)$.

For example, at $k = 4$ the only solution is $(x_1, x_2, x_3) = (2, 0, 2)$, and indeed $[z^4]A(z) = 1$.
