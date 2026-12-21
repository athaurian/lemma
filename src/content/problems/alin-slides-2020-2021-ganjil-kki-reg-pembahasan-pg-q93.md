---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q93"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
    text: '$\operatorname{Nulitas}(A) \ge 3$'
  - key: "b"
    text: '$\operatorname{Nulitas}(A) = 4$'
  - key: "c"
    text: '$\operatorname{Nulitas}(A) = 6$'
  - key: "d"
    text: '$\operatorname{Nulitas}(A) < 3$'
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: a is selected and highlighted."
---

## Problem

Diberikan $A$ matriks berordo $4 \times 7$, maka pernyataan yang selalu **benar** adalah...

a. $\operatorname{Nulitas}(A) \ge 3$

b. $\operatorname{Nulitas}(A) = 4$

c. $\operatorname{Nulitas}(A) = 6$

d. $\operatorname{Nulitas}(A) < 3$

## Hint

Rank-nullity: the nullity is 7 minus the rank, and the rank of a $4 \times 7$ matrix is at most 4.

## Solution

$\operatorname{rank}(A) \le \min(4, 7) = 4$, so

$$\operatorname{nullity}(A) = 7 - \operatorname{rank}(A) \ge 7 - 4 = 3.$$

The inequality in a is always true. The other values are not forced: the nullity equals 3 when the rank is 4, and can be 4, 5, 6, or 7 when the rank drops.

The answer is **a**.
