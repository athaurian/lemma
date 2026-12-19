---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q12"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 12
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q12.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide stops at the generating function, the coefficient is worked out here."
---
## Problem

Berapa cara membagikan 8 potong kue kepada 3 orang anak sehingga setiap anak menerima 2 sampai 4 potong kue?

## Hint

Let $x_i$ be the number of pieces child $i$ receives. Each $x_i$ lies in $\{2,3,4\}$, so count the coefficient of $z^8$ in $(z^2+z^3+z^4)^3$.

## Solution

Write the distribution as

$$x_1 + x_2 + x_3 = 8, \qquad 2 \le x_1 \le 4, \quad 2 \le x_2 \le 4, \quad 2 \le x_3 \le 4.$$

Each child contributes the generating function $z^2 + z^3 + z^4$, so the number of distributions is the coefficient of $z^8$ in

$$(z^2 + z^3 + z^4)^3.$$

Factor out $z^2$ from each factor:

$$(z^2 + z^3 + z^4)^3 = z^6(1 + z + z^2)^3.$$

The coefficient of $z^8$ equals the coefficient of $z^2$ in $(1+z+z^2)^3 = 1 + 3z + 6z^2 + \dots$, which is $6$.

Concretely: the shares $(2,2,4)$ in $3$ orders and $(2,3,3)$ in $3$ orders, for a total of $6$ distributions.
