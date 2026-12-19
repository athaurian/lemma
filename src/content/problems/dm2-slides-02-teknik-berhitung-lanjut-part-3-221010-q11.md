---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q11"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 11
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q11.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 19-21)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Carilah solusi untuk persamaan $x_1 + x_2 = 11$ dengan syarat $x_1$ dan $x_2$ adalah bilangan bulat positif yang memenuhi $3 \le x_1 \le 5$ dan $6 \le x_2 \le 9$

## Hint

Encode the allowed values of each variable as a generating function: one term $z^k$ per allowed value. A solution of $x_1 + x_2 = 11$ is a pair of terms whose exponents add to $11$, so count the coefficient of $z^{11}$ in the product.

## Solution

For $x_1 \in \{3,4,5\}$ the generating function is

$$z^3 + z^4 + z^5,$$

and for $x_2 \in \{6,7,8,9\}$ it is

$$z^6 + z^7 + z^8 + z^9.$$

Every solution of $x_1 + x_2 = 11$ corresponds to one way of choosing a term from each factor whose exponents add to $11$, so the number of solutions is the coefficient of $z^{11}$ in

$$(z^3 + z^4 + z^5)(z^6 + z^7 + z^8 + z^9).$$

The pairs of exponents that sum to $11$ are

$$z^3 z^8, \quad z^4 z^7, \quad z^5 z^6,$$

hence the coefficient is $3$. The three solutions are $(x_1, x_2) = (3,8), (4,7), (5,6)$.
