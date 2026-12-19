---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q19"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 19
question_label: "Latihan (slide 35) (1)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q19.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The gifts are treated as identical, following the generating-function counting model of the deck. If the 10 gifts were distinct, the count would instead be 13230."
---
## Problem

Ada berapa cara untuk membagikan 10 hadiah kepada 3 orang anak dengan syarat sebagai berikut:
- Setiap anak harus mendapatkan hadiah
- Setiap anak tidak boleh menerima hadiah dalam jumlah yang ganjil

## Hint

Each child receives a positive even number of gifts, so one child contributes $z^2 + z^4 + z^6 + \dots = \frac{z^2}{1-z^2}$. Count the coefficient of $z^{10}$ in the cube.

## Solution

The number of gifts a child may receive is $2, 4, 6, \dots$, so the generating function for one child is

$$z^2 + z^4 + z^6 + \dots = \frac{z^2}{1-z^2}.$$

For three children the number of distributions is the coefficient of $z^{10}$ in

$$\left(\frac{z^2}{1-z^2}\right)^3 = z^6 \cdot \frac{1}{(1-z^2)^3}.$$

The coefficient of $z^{10}$ equals the coefficient of $u^2$ in $(1-u)^{-3}$, with $u = z^2$:

$$(1-u)^{-3} = \sum_{k \ge 0} \binom{k+2}{2} u^k, \qquad \binom{4}{2} = 6.$$

Concretely the even shares summing to 10 are $(2,2,6)$ in 3 orders and $(2,4,4)$ in 3 orders, again $6$ distributions.
