---
id: "alin-uas-jawab-pg-uas-1-q33"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 33
question_label: "33"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\operatorname{Nulitas}(A) \\ge 3$"
  - key: "b"
    text: "$\\operatorname{Nulitas}(A) = 4$"
  - key: "c"
    text: "$\\operatorname{Nulitas}(A) = 6$"
  - key: "d"
    text: "$\\operatorname{Nulitas}(A) < 3$"
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 11)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 11)"
has_diagram: false
---

## Problem

Diberikan $A$ matriks berordo $4 \times 7$, maka pernyataan yang selalu **benar** adalah...

a. $\operatorname{Nulitas}(A) \ge 3$

b. $\operatorname{Nulitas}(A) = 4$

c. $\operatorname{Nulitas}(A) = 6$

d. $\operatorname{Nulitas}(A) < 3$

## Hint

Rank-nullity for a $4 \times 7$ matrix: $\operatorname{nulitas} = 7 - \operatorname{rank}$, and $\operatorname{rank} \le 4$.

## Solution

The answer is **a**. The rank satisfies $\operatorname{rank}(A) \le \min(4,7) = 4$, so by rank-nullity

$$\operatorname{Nulitas}(A) = 7 - \operatorname{rank}(A) \ge 7 - 4 = 3.$$

The exact nullity depends on $A$ (it can be $3, 4, 5, 6$ or $7$), so b, c and d are not always true.

## Rubric Notes

Source markings: **a** is highlighted and also saved.
