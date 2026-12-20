---
id: "alin-uas-pilgan-uas-alin-20-21-1-q33"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 33
question_label: "33"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: 'Nulitas($A$) $\ge 3$'
  - key: "b"
    text: 'Nulitas($A$) $= 4$'
  - key: "c"
    text: 'Nulitas($A$) $= 6$'
  - key: "d"
    text: 'Nulitas($A$) $< 3$'
correct_choice:
  - "a"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan $A$ matriks berordo $4 \times 7$, maka pernyataan yang selalu benar adalah...

## Hint

Rank-nullity: nullity equals the number of columns minus the rank, and the rank is at most the number of rows.

## Solution

$A$ has $7$ columns and at most $4$ pivots (one per row), so $\operatorname{rank}(A) \le 4$. By rank-nullity,

$$\operatorname{nulitas}(A) = 7 - \operatorname{rank}(A) \ge 7 - 4 = 3.$$

So **a** always holds. The value of the nullity can be $3, 4, 5, 6$ or $7$, so b, c and d are not always true.
