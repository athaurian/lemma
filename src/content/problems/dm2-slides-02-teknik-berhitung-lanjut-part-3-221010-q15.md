---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q15"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 15
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q15.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 28-29)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Ada berapa cara kita membayar 20 ribu jika kita mempunyai uang pecahan 5 ribu dan 10 ribu dimana urutan uangnya diperhatikan?

## Hint

Order matters now, so a payment is a sequence of coins. With $k$ coins the generating function is $(z^5+z^{10})^k$, and the total is $\sum_{k \ge 0} (z^5+z^{10})^k$. Count the coefficient of $z^{20}$.

## Solution

When the order of the notes matters, a payment is a sequence of 5-thousand and 10-thousand notes. With exactly $k$ notes the amount is encoded by $(z^5 + z^{10})^k$, so all payments are counted by the coefficient of $z^{20}$ in

$$(z^5+z^{10})^0 + (z^5+z^{10})^1 + (z^5+z^{10})^2 + (z^5+z^{10})^3 + (z^5+z^{10})^4 + \dots$$

Collecting the terms of degree $20$:

- from $(z^5+z^{10})^2$: $z^{10}z^{10}$, one way
- from $(z^5+z^{10})^3$: $z^5 z^5 z^{10}$ in its $3$ orders, three ways
- from $(z^5+z^{10})^4$: $z^5 z^5 z^5 z^5$, one way

Higher powers cannot reach $z^{20}$ with nonzero coefficient, so the coefficient is

$$1 + 3 + 1 = 5.$$

The five sequences are $(10,10)$, $(5,5,10)$ in 3 orders, and $(5,5,5,5)$.
